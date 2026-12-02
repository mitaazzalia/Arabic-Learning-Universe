import { localLessons } from '../data/lessons'
import type { Lesson } from '../types'

/**
 * Materi kurikulum saat ini dibundel bersama aplikasi agar tetap tersedia
 * tanpa layanan database. Firebase dipakai untuk akun, kelas, dan progres.
 */
export async function loadLessons(): Promise<{ lessons: Lesson[]; source: 'local' }> {
  return { lessons: localLessons, source: 'local' }
}
