# Arabic Learning City v1.1.1 — Firebase Edition

Arabic Learning City adalah platform pembelajaran Bahasa Arab berbasis eksplorasi kota. Pengguna masuk dengan email dan kata sandi sebelum mengakses pembelajaran. Siswa dapat mendaftar sendiri; pendaftaran guru memerlukan persetujuan administrator. Jenjang akun: SMP/MTs atau SMA/MA.

## Fitur dan pembaruan

- Tema visual **Midnight Arabic City**: deep navy, midnight blue, cyan, electric blue, violet, dan aksen gold.
- Enam kawasan, 37 lokasi, peta kota interaktif, subtema, materi bacaan, kamus, dan kuis bertingkat.
- Audio narasi, soal menyimak, dan mufradat memakai Web Speech API browser. Tidak ada MP3 atau generator audio.
- Firebase Authentication untuk login, pendaftaran, dan pemulihan kata sandi.
- Cloud Firestore untuk profil, kelas, undangan email, dan progres lintas perangkat.
- Guru membuat kelas, membagikan kode, mengundang siswa melalui email, serta memantau nilai, percobaan, XP, dan tahap yang diselesaikan.

## Inventaris konten

- 6 kawasan: Pendidikan, Transportasi, Kesehatan, Permukiman, Perdagangan, dan Rekreasi.
- 37 lokasi pembelajaran dan 113 subtema kontekstual.
- 570 entri dari *Kamus Bahasa Arab untuk Pemula* (281 isim dan 289 fi'il), halaman 5–46.
- 147 entri pengayaan lokasi; total 717 kosakata.
- 289 entri fi'il yang bentuk madhi, mudhari, dan amr-nya belum memiliki harakat lengkap tetap ditandai **Perlu verifikasi guru**. Harakat tidak ditebak otomatis karena dapat mengubah bentuk dan makna.

## Setup Firebase

Ikuti `FIREBASE_SETUP.md` untuk membuat proyek Firebase, mengaktifkan Email/Password Authentication, membuat Firestore, menerapkan `firestore.rules`, dan memasukkan konfigurasi Firebase ke Vercel. Versi ini tidak memakai Supabase.

## Audio browser

Audio menggunakan `SpeechSynthesisUtterance` melalui satu pengendali bersama agar pemutar narasi dan kamus tidak saling menumpuk. Daftar suara diperbarui ketika browser selesai memuat voice. Tombol putar mengirim teks Arab ke suara yang tersedia pada browser/perangkat siswa. Ketersediaan suara dan aksen Arab tetap bergantung pada browser serta paket bahasa/speech voice yang terpasang; perubahan kode tidak memasang voice Arab ke sistem operasi. Chrome atau Microsoft Edge versi terbaru direkomendasikan.

Untuk memeriksa output speaker dan ketersediaan suara Arab, buka `/tes-suara-bahasa-arab.html` setelah website dijalankan atau dideploy. Halaman ini menyediakan tes bunyi perangkat dan tes pembacaan Bahasa Arab secara terpisah.

## Menjalankan aplikasi lokal (opsional)

Persyaratan: Node.js 20.19+ atau 22.12+ dan npm 10+. VS Code tidak wajib. Di Windows, klik dua kali `JALANKAN_WEBSITE.bat`, atau jalankan `npm install`, lalu `npm run dev`. Isi variabel Firebase pada `.env.local` bila menjalankan aplikasi lokal.

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Dokumentasi

- `MULAI_DI_SINI.md` — ringkasan paket dan alur aktivasi.
- `FIREBASE_SETUP.md` — pembuatan proyek Firebase, database, role guru, dan Vercel.
- `firestore.rules` — aturan keamanan Firestore.
- `GITHUB_TANPA_VSCODE.md` — pembaruan repository melalui browser GitHub.
- `PERBAIKAN_VERCEL.md` — konfigurasi deployment.
- `docs/CONTENT_AUDIT.md` — inventaris konten dan status verifikasi.
- `docs/KAMUS_AUDIT.csv` — audit entri kamus sumber.
- `docs/PENGAYAAN_LOKASI.csv` — audit kosakata pengayaan.
- `docs/REFERENSI_KURIKULUM.md` — referensi buku Kemenag dan status audit tema.

## Status validasi

Perbaikan tipe TypeScript pada dashboard kelas dan pembacaan undangan Firebase telah diterapkan pada v1.1.1. Pemeriksaan sintaks terhadap 27 file TypeScript/TSX berhasil dan arsip ZIP telah diverifikasi. Build produksi penuh belum dapat dijalankan di lingkungan penyusunan karena registry npm tidak merespons saat pemasangan dependency. Setelah mengunggah source ke GitHub, biarkan Vercel menjalankan build dan uji alur akun pada deployment.
