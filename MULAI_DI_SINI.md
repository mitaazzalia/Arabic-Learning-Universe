# MULAI DI SINI — Arabic Learning City v0.8

Versi ini sudah membawa tampilan dark navy dan halaman masuk/daftar. Ikuti langkah singkat berikut.

## A. Membuka website di komputer

1. Ekstrak ZIP ke folder yang mudah ditemukan.
2. Buka folder `arabic-learning-universe` melalui File Explorer.
3. Klik dua kali file `JALANKAN_WEBSITE.bat`. File ini akan memasang paket yang diperlukan (jika belum ada), menjalankan website, dan membuka browser.
4. Jangan tutup jendela hitam selama website digunakan. VS Code tidak wajib untuk menjalankan pratinjau.
5. Sebelum Supabase disambungkan, tekan **Jelajahi pratinjau tanpa akun** untuk melihat isi website.

## B. Mengaktifkan login sungguhan

1. Di folder utama proyek, salin `.env.example`, lalu ubah nama salinannya menjadi `.env.local`.
2. Buka Supabase → Project Settings → API.
3. Isi `.env.local` dengan Project URL dan Publishable key dari proyek Supabase milikmu:

   ```env
   VITE_SUPABASE_URL=https://PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxx
   ```

4. Di Supabase → SQL Editor, jalankan `supabase/schema.sql` jika belum pernah dijalankan.
5. Jalankan juga `supabase/migrations/20261201_auth_stage1.sql`.
6. Matikan server Vite jika masih berjalan, lalu jalankan lagi `npm.cmd run dev`.

Setelah itu, siswa bisa mendaftar menggunakan nama lengkap, email, kata sandi, dan jenjang SMP/MTs atau SMA/MA. Guru dapat mengajukan akses, tetapi hak guru harus disetujui administrator.

## C. Memperbarui website Vercel tanpa VS Code

1. Ekstrak ZIP ini menggunakan File Explorer.
2. Buka repository GitHub yang terhubung ke Vercel.
3. Pilih **Add file → Upload files**, lalu unggah isi folder proyek `arabic-learning-universe` (termasuk folder `src`, `public`, `supabase`, dan file `package.json`).
4. Commit perubahan ke branch yang dipakai Vercel, biasanya `main`.
5. Vercel akan memulai deployment baru secara otomatis jika integrasi GitHub aktif.
6. Masukkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` pada Vercel → Project → Settings → Environment Variables jika login sungguhan ingin diaktifkan.

Alternatif: buka folder proyek di VS Code dan push melalui Git, tetapi langkah itu tidak wajib jika kamu nyaman memakai GitHub melalui browser.


**Penting:** Jangan pernah memasukkan Supabase `service_role` key ke file frontend atau GitHub.

## Yang belum dikerjakan pada tahap ini

Dashboard guru, pengelolaan kelas, kode gabung kelas, dan sinkronisasi progres siswa ke Supabase akan dibuat pada tahap berikutnya. Untuk sekarang, progres belajar masih tersimpan di browser.
