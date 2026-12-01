# Memperbarui Arabic Learning City lewat GitHub (tanpa VS Code)

Paket ini sudah disiapkan agar kamu dapat mengunggah source code langsung melalui browser GitHub. VS Code tidak wajib untuk langkah deployment ini.

## Langkah

1. Unduh ZIP `arabic-learning-city-v0.8-dark-auth-repair.zip` dan ekstrak melalui File Explorer.
2. Buka repository GitHub yang digunakan oleh proyek Vercel Arabic Learning City.
3. Pastikan kamu berada di branch deployment (umumnya `main`).
4. Klik **Add file → Upload files**.
5. Dari folder `arabic-learning-universe` hasil ekstraksi, unggah isi proyek: folder `src`, `public`, `supabase`, `tools`, serta file seperti `package.json`, `index.html`, `vite.config.ts`, dan README.
6. Jangan mengunggah `.env.local`, password database, Secret API Key, atau file rahasia lainnya.
7. Klik **Commit changes**.
8. Jika GitHub sudah terhubung ke Vercel, deployment baru akan dimulai otomatis.

## Perbaikan error Three Fiber

Log Vercel yang kamu kirim menunjukkan `@react-three/fiber` dan `@react-three/drei` belum terdaftar sebagai dependencies, sementara repository masih memiliki `UniverseScene.tsx`. `package.json` pada ZIP ini sudah menambahkan kedua paket tersebut. Jadi file `UniverseScene.tsx` lama yang tertinggal di GitHub tetap dapat menemukan dependensinya.

## Supabase

Paket ini tidak memuat kredensial Supabase milikmu. Untuk login sungguhan, environment variables harus disimpan di Vercel Project Settings → Environment Variables. Gunakan hanya Project URL dan Publishable Key. Jangan unggah `service_role` key atau password database ke GitHub.
