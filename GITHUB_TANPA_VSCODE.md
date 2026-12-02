# Memperbarui GitHub tanpa VS Code

1. Unduh ZIP Arabic Learning City versi Firebase dan ekstrak di komputer.
2. Buka repository GitHub yang terhubung ke proyek Vercel `arabiclearningcity`.
3. Pilih **Add file → Upload files**.
4. Unggah isi folder proyek hasil ekstraksi (bukan folder ZIP dan bukan folder pembungkus terluar).
5. Tunggu unggahan selesai, tulis commit message, lalu klik **Commit changes**.
6. Vercel akan menjalankan deployment otomatis jika repository masih terhubung.

Sebelum deployment, buat proyek Firebase dan ikuti `FIREBASE_SETUP.md`. Tambahkan enam variabel `VITE_FIREBASE_*` pada Vercel → Settings → Environment Variables. Terapkan isi `firestore.rules` pada Firebase Console.

Jika GitHub menolak unggahan banyak file sekaligus, unggah folder secara bertahap sambil mempertahankan struktur direktori. Jangan mengunggah `.env.local`, private key, atau service-account JSON.
