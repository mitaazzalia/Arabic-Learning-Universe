# Arabic Learning City — versi Firebase

**Versi ini tidak memakai Supabase.** Akun, kelas, undangan, dan progres memakai Firebase Authentication + Cloud Firestore. Audio Arab menggunakan suara otomatis browser, tanpa MP3.

## Mulai

1. Baca `FIREBASE_SETUP.md`.
2. Buat proyek Firebase, aktifkan Email/Password Authentication, buat Firestore, dan terapkan `firestore.rules`.
3. Masukkan enam nilai konfigurasi Firebase ke Environment Variables Vercel.
4. Deploy ulang project `arabiclearningcity`.
5. Daftarkan akun guru dan ubah role `teacher_pending` menjadi `teacher` di Firestore untuk menyetujui guru pertama.

## Isi paket

- `src/` — aplikasi React/Vite, materi kota, mufradat, kuis, audio browser, autentikasi, kelas, dan progres.
- `firestore.rules` — aturan keamanan database.
- `FIREBASE_SETUP.md` — panduan pembuatan dan pengaturan Firebase.
- `.env.example` — nama variabel konfigurasi Firebase.

## Perubahan penting

- Seluruh dependensi dan konfigurasi Supabase dihapus.
- Login dan registrasi email/kata sandi menggunakan Firebase Authentication.
- Siswa dapat mendaftar sendiri pada jenjang SMP/MTs atau SMA/MA.
- Guru dapat membuat kelas dan mengundang siswa melalui email; siswa juga dapat bergabung memakai kode kelas.
- Progres kuis tersimpan lintas perangkat dan dapat dipantau guru melalui kelas.
- Audio tetap memakai Web Speech API browser; tidak ada generator MP3.
