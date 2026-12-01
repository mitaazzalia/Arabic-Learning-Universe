# Arabic Learning City v0.8.0

Website pembelajaran Bahasa Arab dengan peta kota ilustratif yang dapat dijelajahi, halaman pembuka dark navy, alur autentikasi email/kata sandi, dan dependensi Three.js yang lengkap untuk kompatibilitas komponen 3D pada repositori GitHub. Siswa memilih kawasan, masuk ke lokasi, membaca teks Arab, menyimak narasi, mempelajari mufradat, dan mengerjakan evaluasi bertingkat.

## Perbaikan kompatibilitas v0.8.0

- Menambahkan `@react-three/fiber` dan `@react-three/drei` ke dependencies. Ini memperbaiki error TypeScript `TS2307` dan elemen JSX Three (`mesh`, `group`, `sphereGeometry`, dan lainnya) apabila file `UniverseScene.tsx` versi lama masih tertinggal di repository GitHub.
- Versi React 19 dan Three.js tetap dipertahankan.
- Tidak menghapus lokasi, materi, kamus, generator audio, atau konfigurasi autentikasi dari versi sebelumnya.

## Penyempurnaan v0.5.0 dan perbaikan audio v0.6.0

### Perluasan kawasan rumah
- Kawasan permukiman kini memiliki 12 tempat belajar: rumah keluarga, ruang keluarga, dapur, kamar tidur, kamar mandi, ruang makan, ruang belajar, garasi, taman rumah, ruang cuci, balkon, dan lorong rumah.
- Sembilan lokasi tambahan memiliki bacaan SMP/MTs dan SMA/MA, teks audio, kosakata, dan evaluasi.

### Perluasan kawasan transportasi
- Kawasan transportasi kini memiliki 11 tempat belajar: bandara, stasiun kereta, terminal bus, pangkalan taksi, halte bus, pelabuhan, tempat parkir, SPBU, jalan dan jembatan, bengkel kendaraan, serta stasiun sepeda.
- Delapan lokasi tambahan memperkaya konteks perjalanan, kendaraan, fasilitas transportasi, dan keselamatan di jalan.

### Kamus Mufradat
- Menambahkan pusat kamus yang dapat dicari dan difilter berdasarkan tema serta jenis kata.
- Memuat 633 entri: 281 isim dari bagian kosakata pada halaman 5–19, 289 fi'il dari halaman 20–46, dan 63 kosakata pengayaan untuk rumah serta fasilitas transportasi.
- Entri fi'il menampilkan bentuk māḍī, muḍāri', dan amr bila tersedia pada sumber.
- Setiap entri kamus sumber menampilkan nomor halaman. Kosakata pengayaan diberi label tersendiri agar tidak tercampur dengan isi buku.
- Ejaan dan beberapa padanan terjemahan dirapikan untuk konsistensi. Butir yang memerlukan verifikasi pengajar tetap perlu ditinjau sebelum digunakan sebagai bahan penilaian resmi.

### Visual
- Mengganti aksen pastel yang terlalu lembut dengan palet lebih tegas: hijau, biru, merah muda, jingga, ungu, dan kuning yang lebih jenuh.
- Memperkuat kontras teks, tombol, kartu kawasan, peta, dan indikator progres.
- Menambahkan ilustrasi khusus untuk kamar tidur, kamar mandi, ruang makan, ruang belajar, garasi, taman, ruang cuci, balkon, lorong, pangkalan taksi, halte, pelabuhan, parkir, SPBU, jembatan, bengkel, dan stasiun sepeda.

## Struktur pembelajaran

1. **Peta kota:** enam kawasan utama dapat dipilih dan didekati melalui animasi zoom.
2. **Peta kawasan:** 37 lokasi belajar tersedia di dalam enam kawasan.
3. **Materi:** qirā'ah, istimā', mufradāt, dan evaluasi.
4. **Kamus Mufradat:** pencarian kosakata Arab/Indonesia, filter isim/fi'il, dan filter kategori tema.
5. **Evaluasi bertingkat:** mudah → menengah → sulit. Nilai minimal 75 membuka tahap berikutnya.
6. **Progres:** XP, tahap yang lulus, dan materi tuntas disimpan di browser melalui `localStorage`.

## Teknologi

- React 19 + Vite + TypeScript
- Tailwind CSS v4 (plugin Vite)
- SVG dan CSS untuk ilustrasi kota, adegan kawasan, serta animasi zoom
- Framer Motion untuk transisi dan interaksi kartu
- Three.js tercantum sebagai dependensi untuk kemungkinan pengembangan 2.5D; peta utama saat ini menggunakan SVG.
- Supabase sebagai fondasi sumber data dan integrasi berikutnya.

## Menjalankan aplikasi

Persyaratan: Node.js 20.19+ atau 22.12+ dan npm 10+.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

Pemeriksaan lokal:

```bash
npm run typecheck
npm run build
npm run preview
```

## Generator MP3 Bahasa Arab untuk materi dan soal Istimā’

Versi 0.6.0 memperbaiki hubungan antara pemutar audio, materi Istimā’, dan soal kuis berbasis audio. Sebelumnya, soal `istima` hanya membawa teks audio; `audioUrl` sering kosong. Selain itu, generator lama hanya membuat tiga MP3 contoh yang tidak digunakan oleh URL materi.

Sekarang:
- Setiap materi SMP dan SMA memperoleh URL MP3 lokal yang konsisten.
- Semua soal dengan sumber `istima` otomatis memakai audio lokasi dan jenjang yang sama.
- Generator membaca data aktual dari 37 lokasi dan membuat manifest **74 MP3** (37 lokasi × 2 jenjang).
- Audio yang sama dipakai bersama oleh tab Istimā’ dan soal-soal menyimak pada lokasi tersebut, sehingga tidak membuat salinan MP3 untuk setiap soal.
- Jika file MP3 belum dibuat, pemutar memberi petunjuk menjalankan generator, bukan hanya memberi peringatan bahwa perangkat tidak memiliki suara Arab.

### Cara paling mudah di Windows

1. Pastikan Node.js, Python 3, dan koneksi internet tersedia.
2. Dari folder utama proyek, jalankan `npm install` satu kali.
3. Klik dua kali `JALANKAN_GENERATOR_AUDIO.bat`.
4. Tunggu generator menyusun manifest dan membuat 74 MP3. Proses pertama dapat memerlukan beberapa menit.
5. Jalankan atau refresh website. Coba tab Istimā’ dan soal yang berlabel Istimā’.

MP3 disimpan di `public/audio/generated/`. Setelah file berhasil dibuat, sertakan folder tersebut ketika mengunggah proyek ke GitHub agar Vercel juga dapat menyajikan audio.

### Menjalankan manual

```bash
npm install
npm run audio:manifest
python -m pip install -r tools/audio-generator/requirements.txt
python tools/audio-generator/generate_mp3.py
```

Untuk membuat ulang seluruh audio:

```bash
python tools/audio-generator/generate_mp3.py --force
```

Generator menggunakan `gTTS` melalui layanan Google Translate TTS. Ini **bukan Google Cloud TTS** dan hanya menggunakan satu suara Arab otomatis; tidak dapat memilih Arthur, Dylan, Zelda, atau Brielle. Audio disimpan pada kecepatan normal; tombol 0,75× memperlambat pemutaran di browser. Guru Bahasa Arab tetap perlu meninjau pelafalan dan kesesuaian audio sebelum digunakan sebagai penilaian.

**Penting:** ZIP berisi generator dan manifest teks, bukan 74 MP3 yang sudah jadi. File MP3 baru terbentuk setelah generator dijalankan pada komputer yang terhubung internet. Jika sebagian gagal karena koneksi, jalankan kembali; file yang sudah ada akan dilewati.

## Konfigurasi Supabase

1. Buat proyek Supabase.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
4. Jalankan `supabase/schema.sql` melalui Supabase Dashboard → SQL Editor.
5. Terbitkan data materi pada tabel `public.lessons` dan isi URL MP3 bila rekaman telah tersedia.

Gunakan hanya anon/publishable key pada frontend. Jangan memasukkan `service_role` key ke file `.env` frontend atau repositori publik.

## Struktur folder utama

```text
arabic-learning-universe/
├── src/
│   ├── components/
│   │   ├── AudioPlayer.tsx
│   │   ├── CityMap.tsx
│   │   ├── DistrictView.tsx
│   │   ├── LessonModal.tsx
│   │   ├── MufradatView.tsx
│   │   └── QuizPanel.tsx
│   ├── data/
│   │   ├── cityData.ts
│   │   ├── expandedCityLessons.ts
│   │   ├── lessonEnrichment.ts
│   │   ├── lessons.ts
│   │   ├── moreCityLessons.ts
│   │   ├── mufradat.ts
│   │   ├── questionBanks.ts
│   │   └── readingExtensions.ts
│   ├── lib/
│   │   ├── audioAssets.ts
│   │   ├── lessonRepository.ts
│   │   └── supabase.ts
│   ├── App.tsx
│   ├── city.css
│   ├── index.css
│   ├── lesson-components.css
│   └── types.ts
├── supabase/
│   ├── schema.sql
│   └── audio-manifest.csv
├── .env.example
├── index.html
└── package.json
```

## Batasan yang masih terbuka

- Autentikasi siswa dan guru serta sinkronisasi progres lintas perangkat belum diaktifkan; progres versi ini masih lokal di browser.
- Rekaman MP3 penutur asli belum disertakan. Audio yang dapat terdengar melalui Web Speech API bergantung pada suara Bahasa Arab di perangkat.
- Sebelum dipakai sebagai penilaian resmi, guru Bahasa Arab perlu meninjau butir soal dari sisi ketepatan bahasa, kesesuaian dengan teks/audio, dan tingkat kesulitan. Bank soal lokal dibangkitkan dari konten materi dan pertanyaan dasar per lokasi.
- Build produksi perlu diverifikasi kembali pada lingkungan yang dapat mengakses registry npm. Pada proses sebelumnya, akses registry mengalami timeout; pemeriksaan sintaks dan validasi data tidak menggantikan build produksi penuh.

---

# Arabic Learning City v0.8.0 · Dark Experience & Auth Stage 1

Pembaruan tahap pertama mengubah tampilan utama menjadi dark navy, menambahkan halaman pembuka dengan ilustrasi kota, serta menambahkan alur masuk dan pendaftaran email/kata sandi.

### Yang berubah pada tahap ini
- Halaman pembuka baru sebelum masuk ke peta kota.
- Tema dark navy diterapkan pada sidebar, topbar, kawasan, kartu lokasi, kamus, materi, audio, dan evaluasi.
- Pendaftaran akun siswa mandiri dengan nama lengkap, email, kata sandi, dan jenjang SMP/MTs atau SMA/MA.
- Pengguna dapat mengajukan pendaftaran sebagai guru. Akun guru **tidak otomatis mendapat hak guru**; permintaan harus disetujui administrator.
- Masuk, keluar, dan reset kata sandi menggunakan Supabase Auth.
- Tombol pratinjau tanpa akun tetap tersedia untuk mencoba tampilan sebelum konfigurasi Supabase selesai.
- 6 kawasan, 37 lokasi, 633 entri kamus, materi, evaluasi, dan generator audio dari versi sebelumnya tetap dipertahankan.

### Menghubungkan ke proyek Supabase

1. Di folder proyek, salin `.env.example` dan beri nama `.env.local`.
2. Buka Supabase Dashboard → **Project Settings → API**.
3. Salin Project URL dan Publishable key ke `.env.local` seperti contoh berikut:

```env
VITE_SUPABASE_URL=https://PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxx
```

4. Di Supabase Dashboard → **SQL Editor**, jalankan `supabase/schema.sql` jika skema dasar belum pernah dijalankan.
5. Setelah itu jalankan `supabase/migrations/20261201_auth_stage1.sql`.
6. Pastikan Authentication → Providers → Email aktif. Jika konfirmasi email diaktifkan, siswa harus membuka email verifikasi sebelum masuk.
7. Jalankan aplikasi:

```powershell
npm.cmd install
npm.cmd run dev
```

Jika file `.env.local` sudah berisi URL dan key, tutup lalu jalankan ulang server Vite agar variabel baru terbaca.

### Mengatur variabel di Vercel

Tambahkan dua Environment Variables berikut pada Vercel Project → Settings → Environment Variables:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Pilih environment **Production**, **Preview**, dan **Development** sesuai kebutuhan, simpan, lalu lakukan redeploy. Jangan memasukkan `service_role` key ke aplikasi frontend atau ke GitHub.

### Persetujuan akun guru

Pendaftaran guru membuat baris permintaan berstatus `pending`, tetapi profil tetap berperan `student` sampai administrator menyetujuinya. Setelah identitas guru diperiksa, administrator dapat menjalankan SQL berikut dengan UUID pengguna yang benar:

```sql
update public.profiles
set role = 'teacher'
where id = 'UUID_PENGGUNA';

update public.teacher_access_requests
set status = 'approved', reviewed_at = now()
where user_id = 'UUID_PENGGUNA';
```

Pembaruan ini sengaja memisahkan permintaan pendaftaran dari pemberian hak akses guru. Siswa tidak dapat menaikkan perannya sendiri melalui browser.

### Batasan tahap 1
- Dashboard guru, manajemen kelas, kode gabung kelas, dan sinkronisasi progres ke database belum diaktifkan pada tahap ini.
- Progres pembelajaran yang sudah ada masih menggunakan penyimpanan browser (`localStorage`). Login sudah disiapkan, tetapi pemantauan lintas perangkat dan rekap kelas menjadi pekerjaan tahap berikutnya.
- Jika Supabase belum dihubungkan, halaman masuk tetap dapat dibuka dan tombol pratinjau dapat digunakan; pendaftaran dan login sungguhan akan aktif setelah environment variables dan SQL dipasang.


## Catatan perbaikan deployment Vercel

Jika log Vercel menampilkan `Cannot find module '@react-three/fiber'` atau `Cannot find module '@react-three/drei'`, gunakan `package.json` v0.8.0 ini. Kedua paket sekarang terdaftar sebagai dependencies produksi sehingga komponen `UniverseScene.tsx` lama yang masih ada di repository tidak lagi gagal hanya karena modul Three Fiber tidak ditemukan. Setelah perubahan masuk ke branch deployment, Vercel akan memasang dependencies baru dan menjalankan build ulang.
