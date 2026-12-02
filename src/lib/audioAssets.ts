import type { GradeLevel } from '../types'

/** Alamat rekaman MP3 untuk materi Bahasa Arab berdasarkan jenjang dan ID pelajaran. */
export function getLessonAudioUrl(lessonId: string, grade: GradeLevel): string {
  return `/audio/generated/${grade.toLowerCase()}/${lessonId}.mp3`
}