# Deployment Arabic Learning City di Vercel

## Pengaturan proyek

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Environment variables Firebase

Tambahkan keenam variabel berikut di Vercel → Project → Settings → Environment Variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Isi nilainya dari Firebase Console → Project settings → Your apps → Web app. Pilih Production (dan Preview bila diperlukan), simpan, lalu redeploy.

## Setelah deploy

1. Tambahkan `arabiclearningcity.vercel.app` pada Firebase Authentication → Settings → Authorized domains.
2. Pastikan Firestore sudah dibuat dan `firestore.rules` sudah dipublikasikan.
3. Uji pendaftaran siswa, login, reset kata sandi, pembuatan kelas guru, join code, undangan email, dan penyimpanan progres.

Audio tidak memerlukan MP3, file tambahan, atau environment variable khusus.
