# Audit Konten dan Aset — Arabic Learning City v1.0.0

## Inventaris yang dipertahankan

| Komponen | Jumlah | Catatan |
|---|---:|---|
| Kawasan utama | 6 | Pendidikan, Transportasi, Kesehatan, Permukiman, Perdagangan, Rekreasi |
| Lokasi belajar | 37 | Seluruh lokasi dari `cityData.ts` tetap ada |
| Entri kamus dari PDF | 570 | 281 isim dan 289 fi'il, halaman 5–46 |
| Pengayaan lokasi | 147 | Entri pengayaan yang telah ada dan tambahan kontekstual |
| Total kamus di UI | 717 | Entri PDF dan pengayaan ditampilkan terpisah melalui label sumber |
| Jalur subtema lokasi | 37 | Setiap lokasi memiliki peta subtema kontekstual |
| Subtema kontekstual | 113 | Terhubung dengan kosakata kamus; status pemetaan tersedia di source |

## Audit harakat

- 281 entri isim dari PDF sudah memiliki tanda harakat pada teks Arab yang digunakan; tetap perlu pemeriksaan penyuntingan.
- 289 entri fi'il memiliki bentuk māḍī, muḍāri', dan amr, tetapi bentuk-bentuk tersebut belum memiliki harakat lengkap pada source data. Semuanya diberi status **Perlu verifikasi guru** dan tercatat dalam `KAMUS_AUDIT.csv`.
- Harakat fi'il tidak diisi dengan pola tebakan otomatis karena perbedaan harakat dapat mengubah bentuk dan makna. Pengisian akhir harus dicocokkan dengan PDF halaman 20–46 atau kamus sharaf yang otoritatif.
- 147 entri pengayaan lokasi ditandai terpisah dari entri PDF dan perlu review guru sebelum dijadikan soal penilaian.

## Audit kurikulum

- Peta Kurikulum memisahkan Fase D (MTs VII–IX), Fase E (MA X), dan Fase F (MA XI–XII).
- Daftar isi BTU resmi yang sudah dicocokkan: MTs IX, MA X, dan MA XII.
- Tema MTs VIII masih berstatus cross-check sekunder; tema MA XI menunggu audit PDF.
- Materi 37 lokasi tetap berstatus pengayaan kontekstual, bukan otomatis bab resmi BTU.

## Audit audio

- Seluruh pemutaran narasi, soal menyimak, dan kartu mufradat menggunakan Web Speech API (`SpeechSynthesisUtterance`).
- Tidak ada kebutuhan file MP3, generator audio, Python, layanan TTS eksternal, atau bucket penyimpanan audio.
- Browser akan menggunakan Arabic speech voice yang tersedia pada perangkat; jika tidak tersedia, pengguna diberi petunjuk untuk mengaktifkan atau memasang suara Arab pada pengaturan bahasa/suara perangkat.
- Kualitas suara dan aksen tidak dapat dijamin sama pada semua perangkat karena disediakan oleh browser/OS.

## Audit akun dan database

- Entry screen mewajibkan login atau pendaftaran email dan kata sandi.
- Siswa dapat mendaftar sendiri dan memilih SMP/MTs atau SMA/MA.
- Pendaftaran guru membuat permintaan akses; hak guru harus disetujui administrator.
- Dashboard siswa mendukung bergabung kelas melalui kode dan ringkasan progres.
- Dashboard guru mendukung pembuatan kelas, kode kelas, penambahan siswa melalui email, dan pemantauan progres siswa di kelas yang dikelola, termasuk jumlah percobaan dan rata-rata nilai terbaik.
- Firebase Authentication dan Firestore Security Rules membatasi akses akun, kelas, serta progres; percobaan kuis di bawah 75 tersimpan sebagai `in_progress`, sedangkan nilai minimal 75 menandai tahap lulus.
- `firestore.rules` membatasi akses profil, kelas, undangan, dan progres.

## Batas verifikasi

- Build Vite penuh tidak dapat dijalankan di lingkungan penyusunan karena registry npm tidak merespons saat instalasi dependency.
- Pemeriksaan sintaks TypeScript/TSX dan import relatif perlu dijalankan ulang setelah perubahan final.
- Deployment Vercel dan alur autentikasi harus diuji pada proyek Firebase setelah environment variables dan Firestore Security Rules diterapkan.
