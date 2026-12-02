# Arabic Learning City — Setup Firebase (tanpa Supabase)

Versi ini memakai **Firebase Authentication + Cloud Firestore** untuk akun, kelas, undangan siswa, dan progres. Materi pembelajaran tetap dibundel di aplikasi. Audio Arab memakai suara bawaan browser; tidak memerlukan file MP3.

## 1. Buat proyek Firebase

1. Buka https://console.firebase.google.com/ lalu masuk dengan akun Google.
2. Pilih **Add project / Tambahkan project**.
3. Beri nama, misalnya `arabic-learning-city`.
4. Google Analytics boleh dimatikan untuk tahap awal.
5. Selesaikan pembuatan proyek.

## 2. Daftarkan aplikasi Web

1. Di halaman Project Overview, klik ikon **Web** (`</>`).
2. Isi nama aplikasi, misalnya `Arabic Learning City Web`.
3. Klik **Register app**.
4. Firebase akan menampilkan konfigurasi aplikasi (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`). Simpan keenam nilai tersebut. Konfigurasi Web ini memang digunakan di aplikasi browser; jangan pernah menaruh service-account private key di website.

## 3. Aktifkan login email dan kata sandi

1. Buka **Build → Authentication**.
2. Klik **Get started**.
3. Buka tab **Sign-in method**.
4. Aktifkan **Email/Password** lalu simpan.

## 4. Buat database Firestore

1. Buka **Build → Firestore Database**.
2. Klik **Create database**.
3. Pilih lokasi yang paling dekat dengan pengguna aplikasi. Lokasi database tidak dapat diubah setelah dibuat.
4. Pilih mode Production.
5. Setelah database dibuat, buka tab **Rules**.
6. Ganti isi rules dengan seluruh isi file `firestore.rules` dari ZIP ini, lalu klik **Publish**.

## 5. Atur domain login

Di **Authentication → Settings → Authorized domains**, pastikan domain berikut ditambahkan:

- `arabiclearningcity.vercel.app`
- `localhost` (untuk pengujian lokal, jika diperlukan)

## 6. Masukkan konfigurasi ke Vercel

Buka Vercel → project `arabiclearningcity` → **Settings → Environment Variables**. Tambahkan keenam variabel berikut menggunakan nilai dari konfigurasi aplikasi Web Firebase:

| Variable | Nilai dari Firebase |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

Pilih environment **Production** (tambahkan Preview bila diperlukan), simpan, lalu deploy ulang. Jangan isi variabel Supabase; versi ini tidak menggunakan Supabase.

## 7. Aktifkan akun guru pertama

Untuk mencegah siswa membuat akun guru sendiri, pendaftaran guru akan berstatus `teacher_pending` sampai disetujui.

1. Buka website dan daftar sebagai **Guru** menggunakan email guru.
2. Di Firebase Console, buka **Authentication → Users** dan salin UID akun guru tersebut.
3. Buka **Firestore Database → Data → profiles**.
4. Buka dokumen yang ID-nya sama dengan UID tadi.
5. Ubah field `role` dari `teacher_pending` menjadi `teacher`.
6. Simpan, lalu minta guru keluar dan masuk kembali.

Setelah itu dashboard guru dapat membuat kelas, membagikan kode kelas, mengundang siswa melalui email, dan memantau progres.

## 8. Alur penggunaan

- **Siswa:** daftar sendiri menggunakan nama, email, kata sandi, dan jenjang SMP/MTs atau SMA/MA.
- **Guru:** daftar dengan email dan kata sandi; akses dashboard aktif setelah role disetujui.
- **Guru membuat kelas:** pilih nama kelas dan jenjang. Kode kelas dibuat otomatis.
- **Siswa bergabung:** masukkan kode kelas atau terima undangan yang dikirim guru ke email akun siswa.
- **Progres:** hasil kuis, tahap lulus, percobaan, nilai terbaik, dan XP disimpan di Firestore. Guru hanya dapat membaca progres pada kelas yang dikelolanya.
- **Audio:** gunakan suara Arab otomatis dari browser. Tidak ada MP3 yang perlu dibuat, disimpan, atau diunggah.

## Catatan keamanan

- File `firestore.rules` membatasi profil dan progres pribadi hanya untuk pemilik akun, serta membatasi akses guru pada kelas yang dikelolanya.
- Jangan pernah memasukkan Firebase service-account JSON, private key, atau kredensial admin ke source code frontend, GitHub, maupun variabel `VITE_`.
- Firebase Web config berisi identifier aplikasi publik. Keamanan data tetap ditentukan oleh Authentication dan Firestore Security Rules.
- Paket Firebase Spark gratis dapat dipakai untuk memulai fitur Authentication dan Firestore sesuai kuota gratis yang berlaku. Periksa kuota dan ketentuan Firebase sebelum penggunaan berskala besar.
