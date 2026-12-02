# Changelog v0.9.0

## Visual & navigasi
- Peta kota diberi latar midnight navy, jalur jalan gelap, aksen cyan, label lokasi dark-glass, dan kedalaman bangunan 2.5D.
- Entry flow login/registrasi tetap menjadi pintu masuk; pratinjau tanpa akun tetap tersedia.
- Menambahkan halaman Peta Kurikulum BTU Kemenag 2025.

## Materi & kamus
- Menambahkan 84 kosakata pengayaan lokasi dengan harakat.
- Total kamus menjadi 717 entri: 570 entri dari PDF + 147 pengayaan lokasi.
- Menambahkan 113 subtema untuk 37 lokasi.
- Menambahkan audio pelafalan pada kartu mufradat menggunakan suara Arab bawaan browser.
- 289 fi'il yang belum memiliki harakat lengkap ditandai untuk verifikasi, bukan diisi dengan harakat tebakan.

## Akun & kelas
- Menambahkan dashboard siswa dan guru.
- Guru dapat membuat kelas, menambahkan siswa melalui email, dan membagikan kode kelas.
- Siswa dapat bergabung melalui kode kelas.
- Menambahkan migrasi Supabase untuk kelas, anggota kelas, progres, RPC, dan RLS.
- Kelulusan level kuis dapat disinkronkan ke Supabase.

## Aset dipertahankan
- 6 kawasan dan 37 lokasi.
- 74 entri manifest audio.
- Materi dan kuis lokal untuk jenjang SMP/SMA.

## Batas paket
- MP3 aktual tidak ada di ZIP source yang tersedia; pertahankan MP3 lama di repository.
- Build Vite penuh belum dapat diverifikasi karena registry npm timeout. Sintaks TS/TSX dan import relatif telah diperiksa.
