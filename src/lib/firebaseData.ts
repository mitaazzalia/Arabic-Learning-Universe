import type { User } from 'firebase/auth'
import {
  collection, doc, getDoc, getDocs, query, runTransaction, setDoc,
  updateDoc, where, writeBatch,
} from 'firebase/firestore'
import { db } from './firebase'
import type { DifficultyLevel, GradeLevel } from '../types'

export type StoredProgress = {
  id: string
  lessonId: string
  gradeLevel: GradeLevel
  difficultyLevel: DifficultyLevel
  status: 'passed' | 'in_progress'
  bestScore: number
  lastScore: number
  attemptCount: number
  xpEarned: number
  lastAttemptAt: number
  updatedAt: number
}

function requireDb() {
  if (!db) throw new Error('Firebase belum dikonfigurasi. Lengkapi pengaturan Firebase terlebih dahulu.')
  return db
}

export function progressDocumentId(grade: GradeLevel, lessonId: string, difficulty: DifficultyLevel) {
  return encodeURIComponent(`${grade}__${lessonId}__${difficulty}`)
}

export async function getStudentProgress(userId: string): Promise<StoredProgress[]> {
  const database = requireDb()
  const snapshot = await getDocs(collection(database, 'studentProgress', userId, 'lessons'))
  return snapshot.docs.map((item) => ({ id: item.id, ...(item.data() as Omit<StoredProgress, 'id'>) }))
}

async function copyProgressToClass(user: User, classId: string, displayName: string, grade: GradeLevel) {
  const database = requireDb()
  const progress = await getStudentProgress(user.uid)
  if (!progress.length) return
  const batch = writeBatch(database)
  progress.forEach((item) => {
    batch.set(doc(database, 'classes', classId, 'studentProgress', item.id), {
      ...item,
      studentId: user.uid,
      studentName: displayName,
      studentEmail: user.email ?? '',
      studentGrade: grade,
      classId,
    }, { merge: true })
  })
  await batch.commit()
}

export async function saveStudentProgress(
  user: User,
  displayName: string,
  lessonId: string,
  grade: GradeLevel,
  difficulty: DifficultyLevel,
  score: number,
): Promise<{ awardedXp: number; progress: StoredProgress }> {
  const database = requireDb()
  const id = progressDocumentId(grade, lessonId, difficulty)
  const progressRef = doc(database, 'studentProgress', user.uid, 'lessons', id)
  const now = Date.now()

  const result = await runTransaction(database, async (transaction) => {
    const snapshot = await transaction.get(progressRef)
    const previous = snapshot.exists() ? snapshot.data() : {}
    const alreadyPassed = previous.status === 'passed'
    const passed = alreadyPassed || score >= 75
    const awardedXp = score >= 75 && !alreadyPassed ? Math.max(10, Math.round(score * 0.25)) : 0
    const progress: StoredProgress = {
      id,
      lessonId,
      gradeLevel: grade,
      difficultyLevel: difficulty,
      status: passed ? 'passed' : 'in_progress',
      bestScore: Math.max(Number(previous.bestScore ?? 0), score),
      lastScore: score,
      attemptCount: Number(previous.attemptCount ?? 0) + 1,
      xpEarned: Number(previous.xpEarned ?? 0) + awardedXp,
      lastAttemptAt: now,
      updatedAt: now,
    }
    transaction.set(progressRef, progress, { merge: true })
    return { awardedXp, progress }
  })

  const membershipSnapshot = await getDocs(collection(database, 'studentClassMemberships', user.uid, 'classes'))
  if (!membershipSnapshot.empty) {
    const batch = writeBatch(database)
    membershipSnapshot.docs.forEach((membership) => {
      batch.set(doc(database, 'classes', membership.id, 'studentProgress', id), {
        ...result.progress,
        studentId: user.uid,
        studentName: displayName,
        studentEmail: user.email ?? '',
        studentGrade: grade,
        classId: membership.id,
      }, { merge: true })
    })
    await batch.commit()
  }

  return result
}

export async function joinClassByCode(user: User, displayName: string, grade: GradeLevel, rawCode: string) {
  const database = requireDb()
  const code = rawCode.trim().toUpperCase()
  const codeSnapshot = await getDoc(doc(database, 'classCodes', code))
  if (!codeSnapshot.exists()) throw new Error('Kode kelas tidak ditemukan. Periksa kembali kode dari guru.')
  const codeData = codeSnapshot.data()
  if (codeData.gradeLevel !== grade) throw new Error(`Kelas ini untuk jenjang ${codeData.gradeLevel === 'SMP' ? 'SMP/MTs' : 'SMA/MA'}, sedangkan akunmu terdaftar pada ${grade === 'SMP' ? 'SMP/MTs' : 'SMA/MA'}.`)

  const classId = String(codeData.classId)
  const memberRef = doc(database, 'classes', classId, 'members', user.uid)
  const existingMember = await getDoc(memberRef)
  if (!existingMember.exists()) {
    await setDoc(memberRef, {
      studentId: user.uid,
      displayName,
      email: user.email ?? '',
      gradeLevel: grade,
      joinedAt: Date.now(),
      joinCode: code,
    })
  }
  await setDoc(doc(database, 'studentClassMemberships', user.uid, 'classes', classId), {
    classId,
    name: codeData.className,
    gradeLevel: codeData.gradeLevel,
    joinCode: code,
    teacherId: codeData.teacherId,
    joinedAt: Date.now(),
  }, { merge: true })
  await copyProgressToClass(user, classId, displayName, grade)
  return String(codeData.className)
}

export async function getPendingInvitations(email: string) {
  const database = requireDb()
  const normalizedEmail = email.trim().toLowerCase()
  const snapshot = await getDocs(query(collection(database, 'classInvitations'), where('email', '==', normalizedEmail)))
  const invitations = snapshot.docs.map((item) => {
    const row = item.data()
    return {
      id: item.id,
      classId: String(row.classId ?? ''),
      className: String(row.className ?? ''),
      gradeLevel: (row.gradeLevel === 'SMA' ? 'SMA' : 'SMP') as GradeLevel,
      teacherId: String(row.teacherId ?? ''),
      email: String(row.email ?? normalizedEmail),
      status: String(row.status ?? ''),
    }
  })
  return invitations.filter((item) => item.status === 'pending')
}

export async function acceptClassInvitation(user: User, displayName: string, grade: GradeLevel, invitationId: string) {
  const database = requireDb()
  const invitationRef = doc(database, 'classInvitations', invitationId)
  const invitationSnapshot = await getDoc(invitationRef)
  if (!invitationSnapshot.exists()) throw new Error('Undangan kelas tidak ditemukan.')
  const invitation = invitationSnapshot.data()
  if (invitation.status !== 'pending') throw new Error('Undangan ini sudah digunakan atau dibatalkan.')
  if (String(invitation.email).toLowerCase() !== String(user.email).toLowerCase()) throw new Error('Undangan ini ditujukan untuk email akun lain.')
  if (invitation.gradeLevel !== grade) throw new Error('Jenjang akunmu tidak sesuai dengan jenjang kelas yang mengundang.')

  const classId = String(invitation.classId)
  const memberRef = doc(database, 'classes', classId, 'members', user.uid)
  const existingMember = await getDoc(memberRef)
  if (!existingMember.exists()) {
    await setDoc(memberRef, {
      studentId: user.uid,
      displayName,
      email: user.email ?? '',
      gradeLevel: grade,
      joinedAt: Date.now(),
      invitationId,
    })
  }
  await setDoc(doc(database, 'studentClassMemberships', user.uid, 'classes', classId), {
    classId,
    name: invitation.className,
    gradeLevel: invitation.gradeLevel,
    teacherId: invitation.teacherId,
    joinedAt: Date.now(),
  }, { merge: true })
  await updateDoc(invitationRef, { status: 'accepted', studentId: user.uid, acceptedAt: Date.now() })
  await copyProgressToClass(user, classId, displayName, grade)
  return String(invitation.className)
}
