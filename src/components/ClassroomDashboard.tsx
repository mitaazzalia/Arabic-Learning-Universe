import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import type { User } from 'firebase/auth'
import {
  Activity, BookOpen, CheckCircle2, Clipboard, GraduationCap,
  KeyRound, Mail, Plus, RefreshCw, School, Search, ShieldCheck, Sparkles,
  Trophy, Users, XCircle,
} from 'lucide-react'
import {
  collection, doc, getDocs, query, setDoc, where,
} from 'firebase/firestore'
import type { GradeLevel } from '../types'
import { db } from '../lib/firebase'
import { acceptClassInvitation, getPendingInvitations, getStudentProgress, joinClassByCode } from '../lib/firebaseData'

type AccountRole = 'student' | 'teacher' | 'admin'
type ClassRow = { id: string; name: string; grade_level: GradeLevel; join_code: string; created_at: number }
type MemberRow = { id: string; class_id: string; student_id: string; joined_at: number; display_name: string; grade_level: GradeLevel; email: string }
type ProfileRow = { id: string; display_name: string | null; grade_level: GradeLevel | null }
type ProgressRow = { id: string; student_id: string; lesson_id: string; grade_level: GradeLevel; difficulty_level: string; status: string; best_score: number | null; last_score: number | null; attempt_count: number; last_attempt_at: number | null; xp_earned: number; updated_at: number }
type StudentRow = { profile: ProfileRow; progress: ProgressRow[] }
type InvitationRow = { id: string; classId: string; className: string; gradeLevel: GradeLevel; teacherId: string; email: string; status: string }

interface Props {
  user: User
  userId: string
  email: string
  displayName: string
  role: AccountRole
  grade: GradeLevel
}

const gradeLabel = (grade: GradeLevel) => grade === 'SMP' ? 'SMP / MTs' : 'SMA / MA'
const classCode = () => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = new Uint8Array(8)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('')
}

const mapProgress = (id: string, row: Record<string, unknown>): ProgressRow => ({
  id,
  student_id: String(row.studentId ?? ''),
  lesson_id: String(row.lessonId ?? ''),
  grade_level: (row.gradeLevel === 'SMA' ? 'SMA' : 'SMP') as GradeLevel,
  difficulty_level: String(row.difficultyLevel ?? ''),
  status: String(row.status ?? 'in_progress'),
  best_score: Number(row.bestScore ?? 0),
  last_score: Number(row.lastScore ?? 0),
  attempt_count: Number(row.attemptCount ?? 0),
  last_attempt_at: Number(row.lastAttemptAt ?? 0) || null,
  xp_earned: Number(row.xpEarned ?? 0),
  updated_at: Number(row.updatedAt ?? 0),
})

export default function ClassroomDashboard({ user, userId, email, displayName, role, grade }: Props) {
  const [classes, setClasses] = useState<ClassRow[]>([])
  const [members, setMembers] = useState<MemberRow[]>([])
  const [students, setStudents] = useState<StudentRow[]>([])
  const [studentProgress, setStudentProgress] = useState<ProgressRow[]>([])
  const [pendingInvites, setPendingInvites] = useState<InvitationRow[]>([])
  const [selectedClassId, setSelectedClassId] = useState('')
  const [className, setClassName] = useState('')
  const [classGrade, setClassGrade] = useState<GradeLevel>(grade)
  const [studentEmail, setStudentEmail] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [queryText, setQueryText] = useState('')

  const selectedClass = classes.find((item) => item.id === selectedClassId) ?? classes[0] ?? null
  const selectedMembers = useMemo(() => members.filter((member) => member.class_id === selectedClass?.id), [members, selectedClass?.id])
  const filteredStudents = useMemo(() => students.filter((student) => {
    const term = queryText.trim().toLocaleLowerCase('id-ID')
    return !term || (student.profile.display_name ?? '').toLocaleLowerCase('id-ID').includes(term)
  }), [queryText, students])
  const totalPassed = students.reduce((sum, student) => sum + student.progress.filter((item) => item.status === 'passed').length, 0)
  const scoreRows = students.flatMap((student) => student.progress).filter((item) => item.best_score !== null)
  const averageScore = scoreRows.length ? scoreRows.reduce((sum, item) => sum + (item.best_score ?? 0), 0) / scoreRows.length : 0

  const loadData = useCallback(async () => {
    if (!db) { setLoading(false); return }
    setLoading(true)
    setError('')
    try {
      if (role === 'teacher' || role === 'admin') {
        const classSnapshot = await getDocs(query(collection(db, 'classes'), where('teacherId', '==', userId)))
        const classList: ClassRow[] = classSnapshot.docs.map((item) => {
          const row = item.data()
          return { id: item.id, name: String(row.name ?? ''), grade_level: (row.gradeLevel === 'SMA' ? 'SMA' : 'SMP') as GradeLevel, join_code: String(row.joinCode ?? ''), created_at: Number(row.createdAt ?? 0) }
        }).sort((a, b) => b.created_at - a.created_at)
        setClasses(classList)
        if (classList.length && !classList.some((item) => item.id === selectedClassId)) setSelectedClassId(classList[0].id)
        if (!classList.length) { setMembers([]); setStudents([]); return }

        const memberRows: MemberRow[] = []
        const progressByStudent = new Map<string, ProgressRow[]>()
        for (const item of classList) {
          const [memberSnapshot, progressSnapshot] = await Promise.all([
            getDocs(collection(db, 'classes', item.id, 'members')),
            getDocs(collection(db, 'classes', item.id, 'studentProgress')),
          ])
          memberSnapshot.docs.forEach((member) => {
            const row = member.data()
            memberRows.push({
              id: member.id,
              class_id: item.id,
              student_id: member.id,
              joined_at: Number(row.joinedAt ?? 0),
              display_name: String(row.displayName ?? 'Siswa'),
              grade_level: (row.gradeLevel === 'SMA' ? 'SMA' : 'SMP') as GradeLevel,
              email: String(row.email ?? ''),
            })
          })
          progressSnapshot.docs.forEach((progress) => {
            const mapped = mapProgress(progress.id, progress.data())
            const current = progressByStudent.get(mapped.student_id) ?? []
            progressByStudent.set(mapped.student_id, [...current.filter((entry) => entry.id !== mapped.id), mapped])
          })
        }
        setMembers(memberRows)
        const uniqueStudents = new Map<string, StudentRow>()
        memberRows.forEach((member) => {
          if (!uniqueStudents.has(member.student_id)) {
            uniqueStudents.set(member.student_id, {
              profile: { id: member.student_id, display_name: member.display_name, grade_level: member.grade_level },
              progress: progressByStudent.get(member.student_id) ?? [],
            })
          }
        })
        setStudents([...uniqueStudents.values()])
      } else {
        const [membershipSnapshot, progressRows, invites] = await Promise.all([
          getDocs(collection(db, 'studentClassMemberships', userId, 'classes')),
          getStudentProgress(userId),
          getPendingInvitations(email),
        ])
        type MembershipRow = { id: string; classId: string; name: string; gradeLevel: GradeLevel; joinCode: string; teacherId: string; joinedAt: number }
        const membershipRows: MembershipRow[] = membershipSnapshot.docs.map((item) => {
          const row = item.data()
          return {
            id: item.id,
            classId: String(row.classId ?? item.id),
            name: String(row.name ?? 'Kelas Bahasa Arab'),
            gradeLevel: (row.gradeLevel === 'SMA' ? 'SMA' : 'SMP') as GradeLevel,
            joinCode: String(row.joinCode ?? ''),
            teacherId: String(row.teacherId ?? ''),
            joinedAt: Number(row.joinedAt ?? 0),
          }
        })
        setClasses(membershipRows.map((row) => ({
          id: String(row.classId ?? row.id),
          name: String(row.name ?? 'Kelas Bahasa Arab'),
          grade_level: (row.gradeLevel === 'SMA' ? 'SMA' : 'SMP') as GradeLevel,
          join_code: String(row.joinCode ?? ''),
          created_at: Number(row.joinedAt ?? 0),
        })))
        setMembers(membershipRows.map((row) => ({
          id: userId,
          class_id: String(row.classId ?? row.id),
          student_id: userId,
          joined_at: Number(row.joinedAt ?? 0),
          display_name: displayName,
          grade_level: grade,
          email,
        })))
        setStudentProgress(progressRows.map((item) => mapProgress(item.id, { ...item, studentId: userId })))
        setPendingInvites(invites as InvitationRow[])
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Data kelas belum dapat dimuat. Periksa konfigurasi Firebase dan aturan akses database.')
    } finally {
      setLoading(false)
    }
  }, [role, selectedClassId, userId, email, displayName, grade])

  useEffect(() => { void loadData() }, [loadData])

  const createClass = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(''); setNotice('')
    if (!db) return
    if (className.trim().length < 2) { setError('Nama kelas minimal 2 karakter.'); return }
    setBusy(true)
    try {
      const code = classCode()
      const classRef = doc(collection(db, 'classes'))
      const createdAt = Date.now()
      await setDoc(classRef, { teacherId: userId, name: className.trim(), gradeLevel: classGrade, joinCode: code, createdAt })
      await setDoc(doc(db, 'classCodes', code), { classId: classRef.id, className: className.trim(), gradeLevel: classGrade, teacherId: userId, createdAt })
      setClassName('')
      setNotice(`Kelas ${className.trim()} berhasil dibuat. Bagikan kode ${code} kepada siswa.`)
      setSelectedClassId(classRef.id)
      await loadData()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Kelas belum berhasil dibuat.')
    } finally { setBusy(false) }
  }

  const addStudent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(''); setNotice('')
    if (!db || !selectedClass) return
    const normalizedEmail = studentEmail.trim().toLowerCase()
    if (!normalizedEmail) return
    setBusy(true)
    try {
      const invitationId = encodeURIComponent(`${selectedClass.id}__${normalizedEmail}`)
      const invitationRef = doc(db, 'classInvitations', invitationId)
      await setDoc(invitationRef, {
        classId: selectedClass.id,
        className: selectedClass.name,
        gradeLevel: selectedClass.grade_level,
        teacherId: userId,
        email: normalizedEmail,
        status: 'pending',
        createdAt: Date.now(),
      })
      setNotice(`Undangan dikirim ke ${normalizedEmail}. Siswa dapat menerimanya setelah masuk menggunakan email tersebut.`)
      setStudentEmail('')
      await loadData()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Undangan belum berhasil dikirim.')
    } finally { setBusy(false) }
  }

  const joinClass = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(''); setNotice('')
    if (joinCode.trim().length < 6) { setError('Masukkan kode kelas yang terdiri dari minimal 6 karakter.'); return }
    setBusy(true)
    try {
      const name = await joinClassByCode(user, displayName, grade, joinCode)
      setNotice(`Berhasil bergabung dengan kelas ${name}.`)
      setJoinCode('')
      await loadData()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Kode kelas belum dapat digunakan.')
    } finally { setBusy(false) }
  }

  const acceptInvite = async (invite: InvitationRow) => {
    setError(''); setNotice(''); setBusy(true)
    try {
      const name = await acceptClassInvitation(user, displayName, grade, invite.id)
      setNotice(`Undangan diterima. Kamu sekarang bergabung dengan kelas ${name}.`)
      await loadData()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Undangan belum dapat diterima.')
    } finally { setBusy(false) }
  }

  const copyCode = async (code: string) => {
    try { await navigator.clipboard.writeText(code); setNotice(`Kode kelas ${code} berhasil disalin.`) }
    catch { setNotice(`Kode kelas: ${code}. Salin kode tersebut secara manual.`) }
  }

  if (!db) return (
    <section className="classroom-page">
      <div className="classroom-hero"><span className="section-tag">CLASSROOM CONNECTION</span><h1>Ruang kelas digital</h1><p>Dashboard kelas memerlukan koneksi Firebase agar akun, kelas, dan progres tersimpan bersama.</p></div>
      <div className="classroom-setup-card"><ShieldCheck size={28}/><strong>Firebase belum terhubung</strong><p>Konfigurasi Firebase belum tersedia pada environment aplikasi.</p></div>
    </section>
  )

  return (
    <section className="classroom-page">
      <div className="classroom-hero">
        <div><span className="section-tag">{role === 'student' ? 'STUDENT CLASSROOM' : 'TEACHER CONTROL CENTER'}</span><h1>{role === 'student' ? 'Kelas pembelajaran saya' : 'Dashboard guru'}</h1><p>{role === 'student' ? 'Gabung ke kelas menggunakan kode dari guru, atau terima undangan kelas melalui email.' : 'Kelola kelas, undang siswa melalui email, dan pantau perkembangan belajar mereka.'}</p></div>
        <div className="classroom-hero-mark">{role === 'student' ? <GraduationCap size={35}/> : <School size={35}/>}<span>مَدْرَسَتِي</span></div>
      </div>

      {notice && <div className="classroom-feedback success"><CheckCircle2 size={17}/>{notice}<button type="button" onClick={() => setNotice('')} aria-label="Tutup pesan"><XCircle size={15}/></button></div>}
      {error && <div className="classroom-feedback error"><XCircle size={17}/>{error}<button type="button" onClick={() => setError('')} aria-label="Tutup pesan"><XCircle size={15}/></button></div>}

      {role === 'student' ? <>
        <div className="classroom-join-grid">
          <form className="classroom-form-card" onSubmit={joinClass}>
            <div className="classroom-form-icon"><KeyRound size={20}/></div><span className="section-tag">JOIN WITH CODE</span><h2>Gabung kelas baru</h2><p>Masukkan kode kelas yang diberikan oleh guru.</p>
            <label>Kode kelas<input value={joinCode} onChange={(event) => setJoinCode(event.target.value.toUpperCase())} placeholder="Contoh: ARAB1234" maxLength={10} required /></label>
            <button className="classroom-primary-button" type="submit" disabled={busy}>{busy ? 'Memproses...' : 'Gabung kelas'} <Plus size={16}/></button>
          </form>
          <div className="classroom-join-info"><Sparkles size={22}/><strong>Belajar bersama guru dan teman</strong><p>Setelah bergabung, progres yang kamu capai dapat dipantau oleh guru kelas. Pilih jenjang yang sesuai dengan profilmu: {gradeLabel(grade)}.</p></div>
        </div>
        {pendingInvites.length > 0 && <section className="classroom-student-section"><div className="classroom-section-title"><div><span className="section-tag">CLASS INVITATIONS</span><h2>Undangan dari guru</h2></div></div><div className="classroom-student-class-grid">{pendingInvites.map((invite) => <article className="classroom-class-card" key={invite.id}><div className="classroom-class-card-top"><span><Mail size={18}/></span><small>{gradeLabel(invite.gradeLevel)}</small></div><h3>{invite.className}</h3><p>Undangan kelas telah dikirim ke email akunmu.</p><button className="classroom-primary-button" type="button" disabled={busy} onClick={() => void acceptInvite(invite)}>Terima undangan <CheckCircle2 size={15}/></button></article>)}</div></section>}
        <div className="classroom-section-title"><div><span className="section-tag">MY CLASSES</span><h2>Kelas yang saya ikuti</h2></div><button className="classroom-refresh" type="button" onClick={() => void loadData()}><RefreshCw size={15}/> Perbarui</button></div>
        {loading ? <div className="classroom-loading">Memuat kelas...</div> : classes.length ? <div className="classroom-student-class-grid">{classes.map((item) => <article className="classroom-class-card" key={item.id}><div className="classroom-class-card-top"><span><School size={18}/></span><small>{gradeLabel(item.grade_level)}</small></div><h3>{item.name}</h3><p>Kode kelas <strong>{item.join_code || 'Undangan email'}</strong></p><div className="classroom-class-card-bottom"><span><CheckCircle2 size={14}/> Terdaftar</span><span>Bergabung {item.created_at ? new Date(item.created_at).toLocaleDateString('id-ID') : '—'}</span></div></article>)}</div> : <div className="classroom-empty"><Users size={28}/><strong>Belum bergabung ke kelas</strong><p>Minta kode kelas kepada guru atau tunggu undangan yang dikirim ke emailmu.</p></div>}
        <div className="classroom-section-title"><div><span className="section-tag">LEARNING RECORD</span><h2>Ringkasan progres tersimpan</h2></div></div>
        <div className="classroom-stats-grid"><article><span><CheckCircle2 size={18}/></span><strong>{studentProgress.filter((item) => item.status === 'passed').length}</strong><small>Tahap lulus</small></article><article><span><Trophy size={18}/></span><strong>{studentProgress.reduce((sum, item) => sum + item.xp_earned, 0)}</strong><small>XP tersimpan</small></article><article><span><BookOpen size={18}/></span><strong>{new Set(studentProgress.map((item) => item.lesson_id)).size}</strong><small>Materi disentuh</small></article></div>
      </> : <>
        <div className="classroom-teacher-stats"><article><span><School size={19}/></span><strong>{classes.length}</strong><small>Kelas aktif</small></article><article><span><Users size={19}/></span><strong>{students.length}</strong><small>Siswa terdaftar</small></article><article><span><CheckCircle2 size={19}/></span><strong>{totalPassed}</strong><small>Tahap lulus</small></article><article><span><Activity size={19}/></span><strong>{averageScore ? Math.round(averageScore) : 0}</strong><small>Rata-rata nilai</small></article></div>
        <div className="classroom-teacher-layout">
          <div className="classroom-teacher-main">
            <div className="classroom-section-title"><div><span className="section-tag">CLASS MANAGEMENT</span><h2>Kelas yang dikelola</h2></div><button className="classroom-refresh" type="button" onClick={() => void loadData()}><RefreshCw size={15}/> Perbarui</button></div>
            <form className="classroom-create-form" onSubmit={createClass}>
              <div className="classroom-create-heading"><Plus size={18}/><div><strong>Buat kelas baru</strong><small>Kode kelas dibuat otomatis setelah kelas disimpan.</small></div></div>
              <div className="classroom-create-fields"><label>Nama kelas<input value={className} onChange={(event) => setClassName(event.target.value)} placeholder="Contoh: Bahasa Arab VIII A" required minLength={2}/></label><label>Jenjang<select value={classGrade} onChange={(event) => setClassGrade(event.target.value as GradeLevel)}><option value="SMP">SMP / MTs</option><option value="SMA">SMA / MA</option></select></label><button className="classroom-primary-button" type="submit" disabled={busy}>{busy ? 'Menyimpan...' : 'Buat kelas'} <Plus size={16}/></button></div>
            </form>
            {loading ? <div className="classroom-loading">Memuat data kelas...</div> : classes.length ? <div className="classroom-class-list">{classes.map((item) => <button className={`classroom-class-row ${selectedClass?.id === item.id ? 'selected' : ''}`} type="button" key={item.id} onClick={() => setSelectedClassId(item.id)}><span className="classroom-class-row-icon"><School size={18}/></span><span className="classroom-class-row-copy"><strong>{item.name}</strong><small>{gradeLabel(item.grade_level)} · {members.filter((member) => member.class_id === item.id).length} siswa</small></span><span className="classroom-class-row-code">{item.join_code}</span></button>)}</div> : <div className="classroom-empty"><School size={28}/><strong>Belum ada kelas</strong><p>Buat kelas pertama untuk mulai memantau progres siswa.</p></div>}
          </div>
          <aside className="classroom-teacher-side">
            {selectedClass ? <>
              <div className="classroom-code-card"><span className="section-tag">CLASS JOIN CODE</span><h3>{selectedClass.name}</h3><div className="classroom-code-value">{selectedClass.join_code}</div><button type="button" onClick={() => void copyCode(selectedClass.join_code)}><Clipboard size={15}/> Salin kode kelas</button><small>Bagikan kode ini kepada siswa dengan jenjang {gradeLabel(selectedClass.grade_level)}.</small></div>
              <form className="classroom-add-student" onSubmit={addStudent}><span className="section-tag">INVITE STUDENT</span><h3>Undang siswa melalui email</h3><p>Undangan akan muncul di akun siswa yang mendaftar menggunakan email ini.</p><label>Email siswa<div><Mail size={15}/><input type="email" value={studentEmail} onChange={(event) => setStudentEmail(event.target.value)} placeholder="siswa@email.com" required/></div></label><button className="classroom-primary-button" type="submit" disabled={busy || !selectedClass}>{busy ? 'Mengirim...' : 'Kirim undangan'} <Plus size={15}/></button></form>
            </> : <div className="classroom-empty"><School size={25}/><strong>Pilih atau buat kelas</strong><p>Detail kelas dan pengelolaan siswa akan tampil di sini.</p></div>}
          </aside>
        </div>
        {selectedClass && <section className="classroom-student-section"><div className="classroom-section-title"><div><span className="section-tag">STUDENT MONITORING</span><h2>Perkembangan siswa</h2><p>Data progres dan nilai hanya ditampilkan untuk siswa di kelas yang kamu kelola.</p></div><label className="classroom-student-search"><Search size={15}/><input value={queryText} onChange={(event) => setQueryText(event.target.value)} placeholder="Cari nama siswa..."/></label></div>
          {filteredStudents.filter((student) => selectedMembers.some((member) => member.student_id === student.profile.id)).length ? <div className="classroom-student-table-wrap"><table className="classroom-student-table"><thead><tr><th>Nama siswa</th><th>Jenjang</th><th>Tahap lulus</th><th>Rata-rata nilai terbaik</th><th>Percobaan</th><th>XP</th><th>Aktivitas terakhir</th></tr></thead><tbody>
            {filteredStudents.filter((student) => selectedMembers.some((member) => member.student_id === student.profile.id)).map((student) => {
              const passed = student.progress.filter((item) => item.status === 'passed')
              const scores = student.progress.map((item) => item.best_score).filter((score): score is number => score !== null)
              const avg = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null
              const latest = student.progress[0]?.last_attempt_at ?? student.progress[0]?.updated_at
              const attempts = student.progress.reduce((sum, item) => sum + Number(item.attempt_count ?? 0), 0)
              return <tr key={student.profile.id}><td><strong>{student.profile.display_name || 'Siswa'}</strong><small>{student.progress.length ? `${new Set(student.progress.map((item) => item.lesson_id)).size} materi disentuh` : 'Belum ada progres tersimpan'}</small></td><td>{student.profile.grade_level ? gradeLabel(student.profile.grade_level) : '—'}</td><td><span className="classroom-passed-pill">{passed.length} tahap</span></td><td>{avg === null ? '—' : `${avg}/100`}</td><td>{attempts}</td><td>{passed.reduce((sum, item) => sum + item.xp_earned, 0)} XP</td><td>{latest ? new Date(latest).toLocaleDateString('id-ID') : 'Belum ada'}</td></tr>
            })}
          </tbody></table></div> : <div className="classroom-empty"><Users size={26}/><strong>Belum ada siswa di kelas ini</strong><p>Bagikan kode kelas atau undang siswa melalui email.</p></div>}
        </section>}
      </>}
    </section>
  )
}
