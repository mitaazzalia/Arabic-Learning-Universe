# Status Arabic Learning City — Migrasi Firebase

- Supabase dihapus dari dependensi dan source aplikasi.
- Firebase Authentication digunakan untuk akun email/kata sandi.
- Cloud Firestore digunakan untuk profil, kelas, undangan email, dan progres.
- Siswa dapat bergabung melalui kode kelas atau menerima undangan email.
- Guru yang mendaftar berstatus `teacher_pending` sampai disetujui melalui Firestore Console.
- Audio menggunakan suara Arab otomatis dari browser, tanpa MP3.
- Materi dan kamus tetap berasal dari data lokal yang dibundel bersama aplikasi.

## Yang masih dibutuhkan sebelum website live

1. Membuat proyek Firebase dan mendaftarkan aplikasi Web.
2. Mengaktifkan Email/Password Authentication dan membuat Firestore.
3. Menerapkan `firestore.rules`.
4. Menambahkan enam variabel Firebase di Vercel.
5. Mengunggah source terbaru ke repository GitHub yang terhubung ke Vercel atau melakukan deployment ulang.
6. Menguji akun siswa dan guru pada URL produksi.

Konfigurasi Firebase dan deployment Vercel tidak dapat diisi otomatis dari sesi ini karena belum ada koneksi akun Firebase/Vercel yang terotorisasi. Panduan langkahnya tersedia di `FIREBASE_SETUP.md`.
