import type { DifficultyQuestionBank, GradeLevel, Lesson, QuizQuestion } from '../types'

type Authored = [string, string, string, string]
type AuthorSet = [Authored, Authored, Authored]
// Pertanyaan kontekstual disusun dari bacaan setiap tema dan jenjang.
const authored: Record<string, AuthorSet> = {
  "school-SMP": [
    [
      "Pukul berapa Ali berangkat ke sekolah?",
      "Pukul tujuh pagi",
      "Pukul enam pagi",
      "Pukul delapan pagi"
    ],
    [
      "Apa yang Ali lakukan ketika waktu istirahat?",
      "Membeli makanan di kantin",
      "Membaca buku di perpustakaan",
      "Bermain di lapangan"
    ],
    [
      "Mengapa Ali memeriksa tas sebelum pulang?",
      "Agar perlengkapan tidak tertinggal di kelas",
      "Agar dapat bertukar tas dengan temannya",
      "Agar bisa membeli perlengkapan baru"
    ]
  ],
  "school-SMA": [
    [
      "Untuk apa Ali menggunakan perpustakaan?",
      "Mencari informasi tambahan",
      "Menyimpan peralatan olahraga",
      "Menyiapkan makanan"
    ],
    [
      "Kegiatan apa yang dilakukan sebelum siswa menuju kelas?",
      "Salam dan kegiatan teratur di halaman",
      "Olahraga setelah pelajaran",
      "Membaca di perpustakaan"
    ],
    [
      "Apa tindakan yang paling mencerminkan fungsi pendidikan dalam bacaan?",
      "Belajar ilmu sekaligus bertanggung jawab menjaga fasilitas",
      "Mengejar nilai tanpa menghormati pegawai",
      "Menggunakan fasilitas tanpa memperhatikan aturan"
    ]
  ],
  "canteen-SMP": [
    [
      "Minuman apa yang dipesan Ahmad?",
      "Susu",
      "Air",
      "Jus"
    ],
    [
      "Apa yang dilakukan Ahmad setelah menanyakan harga?",
      "Membayar dan mengambil makanan",
      "Kembali ke kelas tanpa makan",
      "Meminta daftar makanan baru"
    ],
    [
      "Tindakan apa yang membantu menjaga kantin tetap rapi?",
      "Meletakkan peralatan makan di tempat yang disediakan",
      "Membiarkan peralatan di kursi",
      "Menumpuk piring di tempat duduk"
    ]
  ],
  "canteen-SMA": [
    [
      "Setelah pelajaran keberapa Ahmad pergi ke kantin?",
      "Kedua",
      "Pertama",
      "Ketiga"
    ],
    [
      "Mengapa Ahmad menanyakan bahan makanan?",
      "Agar dapat memilih hidangan yang sesuai",
      "Agar bisa mengetahui jadwal pelajaran",
      "Agar dapat menentukan jumlah kursi"
    ],
    [
      "Bagaimana siswa menerapkan sikap bertanggung jawab di kantin?",
      "Memilih makanan sesuai kebutuhan dan membuang sampah pada tempatnya",
      "Membeli semua makanan lalu meninggalkan sisanya",
      "Mendahulukan makan hingga melewatkan pelajaran"
    ]
  ],
  "classroom-SMP": [
    [
      "Siapa yang menulis judul pelajaran di papan?",
      "Guru",
      "Fatimah",
      "Teman Fatimah"
    ],
    [
      "Bagaimana Fatimah bertindak ketika tidak memahami sebuah kata?",
      "Mengangkat tangan dan bertanya",
      "Menutup buku dan menunggu",
      "Menyalin jawaban tanpa bertanya"
    ],
    [
      "Jika kamu belum memahami penjelasan, tindakan apa yang sesuai dengan contoh Fatimah?",
      "Meminta penjelasan kepada guru dengan tertib",
      "Mengabaikan kata yang belum dipahami",
      "Menghentikan penjelasan dengan berbicara sendiri"
    ]
  ],
  "classroom-SMA": [
    [
      "Apa yang ditinjau Fatimah sebelum guru menjelaskan?",
      "Catatan sebelumnya",
      "Jadwal olahraga",
      "Daftar kehadiran"
    ],
    [
      "Bagaimana guru memperjelas materi?",
      "Menggunakan contoh dan gambar",
      "Meniadakan pertanyaan",
      "Membatasi latihan bersama"
    ],
    [
      "Apa yang dapat mendukung suasana belajar menurut bacaan?",
      "Diskusi disertai sikap saling menghargai",
      "Persaingan tanpa mendengarkan teman",
      "Menyalin catatan tanpa memahami materi"
    ]
  ],
  "library-SMP": [
    [
      "Buku tentang apa yang dicari Maryam?",
      "Hewan",
      "Tumbuhan",
      "Sejarah"
    ],
    [
      "Apa yang digunakan Maryam untuk meminjam buku?",
      "Kartu perpustakaan",
      "Buku catatan",
      "Kartu ujian"
    ],
    [
      "Jika masa pinjam berakhir, apa tindakan yang sesuai dengan sikap Maryam?",
      "Mengembalikan buku tepat waktu",
      "Menyimpan buku tanpa izin",
      "Menukar buku dengan milik teman"
    ]
  ],
  "library-SMA": [
    [
      "Apa topik proyek Maryam?",
      "Lingkungan",
      "Olahraga",
      "Transportasi"
    ],
    [
      "Mengapa Maryam mencatat judul buku dan nomor halaman?",
      "Agar dapat merujuk kembali informasi",
      "Agar bisa membeli buku baru",
      "Agar tidak perlu membandingkan sumber"
    ],
    [
      "Jika dua referensi berbeda isinya, strategi yang sesuai dengan bacaan adalah ...",
      "Membandingkan sumber dan mencatat rujukan",
      "Memilih informasi pertama tanpa memeriksa",
      "Menghapus semua catatan rujukan"
    ]
  ],
  "home-SMP": [
    [
      "Berapa jumlah kamar tidur di rumah Hasan?",
      "Tiga",
      "Dua",
      "Empat"
    ],
    [
      "Apa yang dibantu Hasan pada pagi hari?",
      "Menata meja",
      "Mencuci kendaraan",
      "Menjemur pakaian"
    ],
    [
      "Apa yang membuat rumah Hasan menjadi tempat yang disukai?",
      "Rasa aman dan nyaman",
      "Jumlah kendaraan yang banyak",
      "Jaraknya yang jauh dari sekolah"
    ]
  ],
  "home-SMA": [
    [
      "Siapa yang menyiapkan makanan pada pagi hari?",
      "Ibu",
      "Hasan",
      "Saudara perempuan Hasan"
    ],
    [
      "Untuk apa keluarga berkumpul pada akhir hari?",
      "Berbagi kabar dan membicarakan kegiatan berikutnya",
      "Membagi ruang tidur baru",
      "Menghitung ukuran bangunan"
    ],
    [
      "Menurut pandangan Hasan, bagaimana keluarga membangun kenyamanan rumah?",
      "Saling membantu dan berbagi tanggung jawab",
      "Memperbesar bangunan tanpa berkomunikasi",
      "Menyerahkan semua tugas kepada satu orang"
    ]
  ],
  "market-SMP": [
    [
      "Kapan Nur pergi berbelanja?",
      "Sabtu pagi",
      "Jumat sore",
      "Minggu malam"
    ],
    [
      "Buah apa yang dipilih ibu setelah menanyakan harga apel?",
      "Apel dan pisang",
      "Jeruk dan mangga",
      "Anggur dan semangka"
    ],
    [
      "Mengapa ibu memeriksa kembali belanjaan sebelum pulang?",
      "Untuk memastikan kebutuhan keluarga lengkap",
      "Untuk membeli ulang semua barang",
      "Untuk mencari kios pakaian baru"
    ]
  ],
  "market-SMA": [
    [
      "Untuk berapa lama kebutuhan rumah yang dibeli Nur dan ibunya?",
      "Satu minggu",
      "Satu hari",
      "Satu bulan"
    ],
    [
      "Apa yang ditanyakan Nur tentang buah kepada penjual?",
      "Asal dan cara penyimpanan",
      "Warna kios dan jadwal pasar",
      "Jumlah pembeli dan nama toko"
    ],
    [
      "Jika dua produk memiliki kualitas berbeda, tindakan yang sesuai dengan pelajaran Nur adalah ...",
      "Membandingkan kualitas dan harga secara santun",
      "Memilih produk termahal tanpa pertimbangan",
      "Membeli keduanya meskipun tidak diperlukan"
    ]
  ],
  "mosque-SMP": [
    [
      "Apa yang dilakukan Umar setelah melepas sepatu?",
      "Berwudu",
      "Membaca buku pelajaran",
      "Merapikan kursi kelas"
    ],
    [
      "Di mana Umar meletakkan mushaf setelah membaca?",
      "Di rak",
      "Di tempat sepatu",
      "Di halaman"
    ],
    [
      "Bagaimana Umar menunjukkan penghormatan terhadap orang yang beribadah?",
      "Menjaga ketenangan dan kebersihan",
      "Berbicara keras di dalam masjid",
      "Meninggalkan barang di saf"
    ]
  ],
  "mosque-SMA": [
    [
      "Kegiatan apa yang diikuti Umar setelah salat?",
      "Halaqah membaca Al-Qur’an dan mengulang hafalan",
      "Pertandingan olahraga",
      "Pertemuan jual beli"
    ],
    [
      "Apa yang dihindari Umar selama beribadah?",
      "Menggunakan telepon",
      "Duduk di saf",
      "Menjaga kebersihan"
    ],
    [
      "Apa penerapan penghormatan masjid selain salat?",
      "Menjaga fasilitas dan menghormati hak orang lain",
      "Mengutamakan kegiatan sendiri tanpa memedulikan orang lain",
      "Meninggalkan mushaf berserakan"
    ]
  ],
  "hospital-SMP": [
    [
      "Keluhan apa yang dirasakan Ahmad?",
      "Sakit perut",
      "Sakit kepala",
      "Sakit gigi"
    ],
    [
      "Informasi apa yang ditanyakan dokter mengenai rasa sakit?",
      "Letak dan waktu mulai",
      "Alamat dan pekerjaan ibu",
      "Jadwal sekolah dan nama guru"
    ],
    [
      "Bagaimana Ahmad membantu proses pemeriksaan?",
      "Menjawab pertanyaan dokter dengan jujur",
      "Menyembunyikan letak rasa sakit",
      "Mengubah jawaban agar cepat pulang"
    ]
  ],
  "hospital-SMA": [
    [
      "Apa yang diukur dokter setelah Ahmad menjawab pertanyaan?",
      "Suhu tubuh",
      "Tinggi badan ibu",
      "Berat tas"
    ],
    [
      "Informasi apa yang ditanyakan dokter sebelum pemeriksaan?",
      "Gejala, durasi, dan makanan sebelumnya",
      "Biaya, jadwal sekolah, dan alamat",
      "Nama teman, hobi, dan pelajaran"
    ],
    [
      "Apa yang mendukung komunikasi selama pemeriksaan?",
      "Memberikan informasi jelas dan bekerja sama dengan petugas",
      "Menjawab tanpa memperhatikan pertanyaan",
      "Menghindari penjelasan gejala"
    ]
  ],
  "park-SMP": [
    [
      "Di mana ayah Fatimah duduk?",
      "Di bawah pohon",
      "Di area permainan anak",
      "Di dekat tempat sampah"
    ],
    [
      "Apa yang dilihat Fatimah ketika berjalan bersama ibu?",
      "Kupu-kupu di atas bunga",
      "Burung di dalam kandang",
      "Ikan di kolam"
    ],
    [
      "Bagaimana keluarga Fatimah menjaga lingkungan sebelum pulang?",
      "Mengumpulkan kertas dan membuangnya ke tempat sampah",
      "Meninggalkan kertas di bangku",
      "Memindahkan sampah ke jalan setapak"
    ]
  ],
  "park-SMA": [
    [
      "Apa kegiatan ayah ketika Fatimah berjalan bersama ibu?",
      "Olahraga ringan",
      "Membaca papan petunjuk",
      "Bermain di area anak"
    ],
    [
      "Apa yang mendorong Fatimah mengusulkan kegiatan membersihkan taman?",
      "Melihat sampah ditinggalkan pengunjung",
      "Melihat bangku baru dipasang",
      "Melihat bunga mulai tumbuh"
    ],
    [
      "Apa penerapan tanggung jawab bersama di taman?",
      "Menjaga fasilitas meskipun bukan milik pribadi",
      "Menjaga hanya tempat duduk sendiri",
      "Mengabaikan petunjuk karena taman milik umum"
    ]
  ],
  "station-SMP": [
    [
      "Siapa yang hendak dikunjungi Sami dan saudarinya?",
      "Kakek",
      "Paman",
      "Guru"
    ],
    [
      "Informasi apa yang dibaca Sami pada layar setelah membeli tiket?",
      "Nomor peron dan waktu keberangkatan",
      "Harga makanan dan nomor meja",
      "Alamat rumah dan nomor telepon"
    ],
    [
      "Mengapa mereka memastikan nomor gerbong sebelum naik?",
      "Agar masuk ke gerbong yang sesuai",
      "Agar dapat berpindah ke kereta lain",
      "Agar tidak perlu menggunakan tiket"
    ]
  ],
  "station-SMA": [
    [
      "Apa yang dibandingkan Sami sebelum membeli tiket?",
      "Waktu keberangkatan",
      "Warna gerbong",
      "Ukuran koper"
    ],
    [
      "Mengapa mereka mendengarkan pengumuman di ruang tunggu?",
      "Untuk mengetahui perubahan jadwal",
      "Untuk memilih makanan selama perjalanan",
      "Untuk mengetahui harga koper"
    ],
    [
      "Jika jadwal kereta berubah, sikap yang sejalan dengan pelajaran Sami adalah ...",
      "Memeriksa pengumuman dan informasi tertulis terbaru",
      "Mengikuti jadwal lama tanpa memeriksa",
      "Naik ke gerbong pertama tanpa melihat nomor"
    ]
  ],
  "restaurant-SMP": [
    [
      "Apa yang dipesan Nur?",
      "Sup dan jus",
      "Nasi dan ayam",
      "Ikan"
    ],
    [
      "Apa yang dilakukan ayah sebelum meninggalkan restoran?",
      "Meminta tagihan lalu membayar",
      "Meminta menu baru",
      "Memilih meja lain"
    ],
    [
      "Jika pelayan telah membawa pesanan, sikap yang dicontohkan keluarga Nur adalah ...",
      "Mengucapkan terima kasih",
      "Meninggalkan meja sebelum makan",
      "Meminta semua pesanan diganti tanpa alasan"
    ]
  ],
  "restaurant-SMA": [
    [
      "Tentang apa keluarga berbincang sambil menunggu makanan?",
      "Kegiatan liburan",
      "Jadwal ujian",
      "Harga tiket"
    ],
    [
      "Apa yang diperiksa keluarga ketika makanan tiba?",
      "Kesesuaian pesanan",
      "Jumlah kursi di ruangan",
      "Warna daftar menu"
    ],
    [
      "Bagaimana mencegah kesalahpahaman antara pelanggan dan pelayan?",
      "Membaca menu dan menyampaikan permintaan dengan santun",
      "Memesan tanpa melihat menu",
      "Menghindari pertanyaan tentang hidangan"
    ]
  ],
  "beach-SMP": [
    [
      "Apa yang dilakukan Hasan di bawah payung?",
      "Menggambar laut",
      "Berenang",
      "Bermain bola"
    ],
    [
      "Bagaimana keadaan laut dan cuaca ketika keluarga tiba?",
      "Laut tenang dan cuaca cerah",
      "Laut bergelombang dan hujan",
      "Laut tenang dan hujan lebat"
    ],
    [
      "Sikap yang dapat diteladani sebelum meninggalkan pantai adalah ...",
      "Memungut sampah dan membuangnya pada tempatnya",
      "Meninggalkan kantong di pasir",
      "Menaruh kertas di dekat air"
    ]
  ],
  "beach-SMA": [
    [
      "Kegiatan apa yang lebih disukai Hasan?",
      "Berjalan dan mengambil foto",
      "Berenang di area khusus",
      "Duduk sepanjang hari"
    ],
    [
      "Apa yang ditemukan Hasan terbawa ombak ke pantai?",
      "Sampah",
      "Peralatan berenang",
      "Papan keselamatan"
    ],
    [
      "Apa tindakan yang sesuai dengan wisata bertanggung jawab?",
      "Mematuhi petunjuk keselamatan dan menjaga pesisir",
      "Berenang di area terlarang sambil mengumpulkan sampah",
      "Mengabaikan sampah karena terbawa ombak"
    ]
  ],
  "airport-SMP": [
    [
      "Berapa lama sebelum penerbangan keluarga Salma tiba?",
      "Dua jam",
      "Satu jam",
      "Tiga jam"
    ],
    [
      "Apa yang diterima Salma setelah menyerahkan paspor dan koper?",
      "Kartu naik pesawat",
      "Kartu perpustakaan",
      "Struk belanja"
    ],
    [
      "Jika pengumuman penerbangan terdengar, apa yang sebaiknya dilakukan sesuai bacaan?",
      "Menuju gerbang yang ditentukan dengan tertib",
      "Berjalan ke sembarang gerbang",
      "Tetap di meja check-in tanpa memperhatikan pengumuman"
    ]
  ],
  "airport-SMA": [
    [
      "Informasi apa yang dibaca Salma pada layar elektronik?",
      "Nomor penerbangan, waktu, dan status",
      "Harga koper, ukuran, dan warna",
      "Nomor kursi, menu, dan harga makanan"
    ],
    [
      "Apa yang dilakukan penumpang setelah pemeriksaan keamanan?",
      "Duduk di dekat gerbang yang ditentukan",
      "Kembali mendaftarkan bagasi",
      "Keluar dari ruang keberangkatan"
    ],
    [
      "Jika status penerbangan berubah, apa sikap yang sesuai dengan pelajaran Salma?",
      "Memeriksa informasi terbaru dan mengikuti petunjuk",
      "Tetap berpegang pada informasi lama",
      "Berbaris di gerbang lain tanpa memeriksa"
    ]
  ],
  "bus-terminal-SMP": [
    [
      "Berapa lama lagi bus berangkat menurut petugas?",
      "Setengah jam",
      "Satu jam",
      "Dua jam"
    ],
    [
      "Apa yang dilakukan ayah setelah memperoleh informasi keberangkatan?",
      "Membeli dua tiket",
      "Membeli satu tiket",
      "Mencari tiket kereta"
    ],
    [
      "Mengapa penumpang menyimpan tiket hingga tujuan?",
      "Agar bukti perjalanan tetap tersedia",
      "Agar bisa membeli tiket yang sama lagi",
      "Agar tidak perlu mengikuti pengumuman"
    ]
  ],
  "bus-terminal-SMA": [
    [
      "Apa yang ditanyakan Yusuf kepada petugas setelah membaca jadwal?",
      "Nomor kursi dan batas bagasi",
      "Harga makanan dan minuman",
      "Alamat rumah dan sekolah"
    ],
    [
      "Mengapa penumpang mendengarkan pengumuman di ruang tunggu?",
      "Untuk mengetahui perubahan jadwal",
      "Untuk mengetahui daftar barang di koper",
      "Untuk mengingat nama kerabat"
    ],
    [
      "Bagaimana Yusuf dapat memilih bus yang sesuai?",
      "Membaca jadwal dan mengonfirmasi informasi kepada petugas",
      "Memilih bus berdasarkan warna",
      "Mengikuti penumpang lain tanpa memeriksa tujuan"
    ]
  ],
  "pharmacy-SMP": [
    [
      "Apa yang dibawa ibu Maryam dari dokter?",
      "Resep",
      "Tiket",
      "Kartu anggota"
    ],
    [
      "Informasi apa yang dijelaskan apoteker setelah menemukan obat?",
      "Waktu minum dan jumlah penggunaan sehari",
      "Harga buku dan jam layanan",
      "Nomor rak dan alamat dokter"
    ],
    [
      "Jika Maryam tidak memahami petunjuk penggunaan, tindakan yang sesuai dengan bacaan adalah ...",
      "Membaca petunjuk dan meminta penjelasan apoteker",
      "Mengubah petunjuk sendiri",
      "Mengabaikan informasi pada kemasan"
    ]
  ],
  "pharmacy-SMA": [
    [
      "Apa yang ditanyakan Maryam kepada apoteker?",
      "Cara menyimpan obat",
      "Cara menulis resep",
      "Alamat rumah pasien"
    ],
    [
      "Apa yang diperiksa ibu sebelum meninggalkan apotek?",
      "Informasi pada kemasan",
      "Nomor antrean berikutnya",
      "Nama petugas lain"
    ],
    [
      "Jika petunjuk penyimpanan dua obat berbeda, apa sikap yang sesuai dengan bacaan?",
      "Mengikuti petunjuk masing-masing dan bertanya kepada apoteker",
      "Menyimpan keduanya dengan cara yang sama tanpa memeriksa",
      "Mengikuti cara penyimpanan obat lain secara otomatis"
    ]
  ],
  "clinic-SMP": [
    [
      "Keluhan apa yang dialami Khalid?",
      "Sakit kepala dan lelah",
      "Sakit perut dan batuk",
      "Sakit gigi dan pilek"
    ],
    [
      "Apa yang dilakukan dokter setelah menanyakan letak dan lama sakit?",
      "Mengukur suhu tubuh",
      "Menimbang tas",
      "Mencatat jadwal sekolah"
    ],
    [
      "Bagaimana Khalid membantu dokter memahami keluhannya?",
      "Menjawab dengan jelas dan mendengarkan nasihat",
      "Menjawab pertanyaan secara acak",
      "Tidak menjelaskan lama rasa sakit"
    ]
  ],
  "clinic-SMA": [
    [
      "Dengan siapa Khalid pergi ke klinik?",
      "Ayah",
      "Ibu",
      "Teman"
    ],
    [
      "Apa yang disarankan dokter setelah pemeriksaan?",
      "Istirahat dan memantau gejala",
      "Menghentikan semua komunikasi",
      "Mengubah jadwal pemeriksaan sendiri"
    ],
    [
      "Bagaimana pasien membantu keteraturan pelayanan klinik?",
      "Menghormati jadwal dan mengikuti petunjuk",
      "Melewati antrean karena sudah pernah diperiksa",
      "Mengabaikan petunjuk jika merasa lebih baik"
    ]
  ],
  "playground-SMP": [
    [
      "Olahraga apa yang dimainkan dua tim siswa?",
      "Sepak bola",
      "Bola basket",
      "Bulu tangkis"
    ],
    [
      "Apa yang menandai dimulainya pertandingan?",
      "Bunyi peluit wasit",
      "Bunyi bel masuk kelas",
      "Tepuk tangan penonton"
    ],
    [
      "Apa sikap yang dicontohkan siswa setelah bermain?",
      "Mengembalikan peralatan ke gudang",
      "Membiarkan bola di lapangan",
      "Menyimpan peralatan untuk diri sendiri"
    ]
  ],
  "playground-SMA": [
    [
      "Apa yang dibagi setiap tim sebelum bertanding?",
      "Peran pemain",
      "Hadiah lomba",
      "Peralatan pribadi"
    ],
    [
      "Apa yang dilakukan pemain selama pertandingan terkait wasit?",
      "Menghormati keputusannya",
      "Menentukan hasil sendiri",
      "Mengabaikan aturannya"
    ],
    [
      "Apa pelajaran olahraga selain kebugaran fisik?",
      "Disiplin, kerja sama, dan menerima hasil",
      "Memenangkan pertandingan dengan cara apa pun",
      "Mengutamakan kemampuan sendiri di atas tim"
    ]
  ],
  "living-room-SMP": [
    [
      "Apa yang dilakukan ibu di dekat jendela?",
      "Membaca buku",
      "Merapikan majalah",
      "Bermain balok"
    ],
    [
      "Apa yang dilakukan Hasan sebelum tidur?",
      "Mengembalikan barang dan mematikan lampu",
      "Menyalakan lampu dan bermain",
      "Membaca majalah di sofa"
    ],
    [
      "Apa kebiasaan keluarga yang mendukung komunikasi?",
      "Membicarakan kejadian hari ini dan saling mendengarkan",
      "Melakukan kegiatan sendiri tanpa berbicara",
      "Memotong pembicaraan anggota keluarga"
    ]
  ],
  "living-room-SMA": [
    [
      "Apa yang diceritakan adik Hasan?",
      "Buku baru",
      "Hasil pertandingan",
      "Pekerjaan ayah"
    ],
    [
      "Mengapa keluarga sepakat mengurangi penggunaan telepon?",
      "Agar komunikasi berlangsung langsung",
      "Agar tidak perlu memilih kegiatan bersama",
      "Agar dapat membaca berita lebih banyak"
    ],
    [
      "Bagaimana kebiasaan berkumpul memperkuat hubungan keluarga?",
      "Dengan mendengarkan dan memahami kebutuhan satu sama lain",
      "Dengan membatasi kesempatan anggota lain berbicara",
      "Dengan mengutamakan perangkat masing-masing"
    ]
  ],
  "kitchen-SMP": [
    [
      "Apa yang dicuci ibu Laila di wastafel?",
      "Sayuran",
      "Roti",
      "Telur matang"
    ],
    [
      "Apa yang dilakukan Laila setelah makan?",
      "Meletakkan peralatan di tempat cuci dan mengelap meja",
      "Menyiapkan sarapan baru",
      "Memindahkan roti ke wastafel"
    ],
    [
      "Apa kebiasaan kebersihan yang dipelajari Laila?",
      "Mencuci tangan dan menjaga kebersihan tempat",
      "Menggunakan meja tanpa membersihkan",
      "Menyimpan peralatan kotor"
    ]
  ],
  "kitchen-SMA": [
    [
      "Apa yang dibaca ibu sebelum memasak?",
      "Resep",
      "Daftar harga",
      "Jadwal sekolah"
    ],
    [
      "Mengapa alat untuk daging dan sayuran dipisahkan?",
      "Untuk membantu menjaga kebersihan",
      "Untuk memperbanyak jumlah peralatan",
      "Untuk mengurangi jumlah bahan"
    ],
    [
      "Apa yang dipelajari Laila dengan ikut menyiapkan makanan?",
      "Perencanaan dan tanggung jawab",
      "Mengutamakan kecepatan daripada keselamatan",
      "Menghindari pembagian tugas"
    ]
  ],
  "supermarket-SMP": [
    [
      "Buah apa yang dipilih Dina?",
      "Apel dan pisang",
      "Mangga dan jeruk",
      "Melon dan anggur"
    ],
    [
      "Apa yang dibaca ayah pada label sebelum menuju kasir?",
      "Harga",
      "Nomor antrean",
      "Nama petugas"
    ],
    [
      "Mengapa menyimpan struk setelah membayar bermanfaat?",
      "Sebagai bukti transaksi yang dapat diperiksa",
      "Untuk menggantikan uang belanja",
      "Untuk menentukan harga sebelum melihat label"
    ]
  ],
  "supermarket-SMA": [
    [
      "Apa saja yang dibaca Dina pada kemasan?",
      "Nama produk, harga, dan tanggal kedaluwarsa",
      "Nama toko, nomor kasir, dan alamat",
      "Warna troli, nomor rak, dan jumlah petugas"
    ],
    [
      "Mengapa keluarga membuat daftar sebelum masuk?",
      "Agar tidak membeli barang yang tidak diperlukan",
      "Agar memilih semua merek yang tersedia",
      "Agar tidak perlu memeriksa harga"
    ],
    [
      "Jika produk menarik tetapi tidak diperlukan, keputusan sesuai bacaan adalah ...",
      "Memeriksa daftar dan mempertimbangkan anggaran",
      "Membelinya karena kemasannya menarik",
      "Mengabaikan daftar dan membeli dua produk"
    ]
  ],
  "bedroom-SMP": [
    [
      "Di mana Salma menyimpan pakaiannya?",
      "Di lemari",
      "Di bawah bantal",
      "Di atas jendela"
    ],
    [
      "Mengapa Salma membuka jendela?",
      "Agar udara masuk",
      "Agar lampu mati",
      "Agar lemari tertutup"
    ],
    [
      "Apa tindakan yang sesuai untuk menjaga kamar tetap rapi?",
      "Merapikan tempat tidur setiap pagi",
      "Meletakkan pakaian di lantai",
      "Membiarkan semua barang di atas kasur"
    ]
  ],
  "bedroom-SMA": [
    [
      "Kapan Salma menggunakan lampu untuk membaca?",
      "Malam hari",
      "Siang hari",
      "Pagi sebelum berangkat"
    ],
    [
      "Apa yang diganti Salma secara teratur?",
      "Seprai",
      "Lemari",
      "Jendela"
    ],
    [
      "Bagaimana Salma menyiapkan kamar untuk beristirahat?",
      "Menutup jendela dan mematikan lampu sebelum tidur",
      "Membiarkan lampu menyala sepanjang malam",
      "Memindahkan semua pakaian ke tempat tidur"
    ]
  ],
  "bathroom-SMP": [
    [
      "Dengan apa Ali mencuci tangan dan wajah?",
      "Air dan sabun",
      "Pasta gigi dan handuk",
      "Air dan sisir"
    ],
    [
      "Apa yang digunakan Ali setelah mencuci wajah?",
      "Handuk untuk mengeringkan wajah",
      "Sikat gigi untuk mengeringkan wajah",
      "Sabun untuk mengeringkan wajah"
    ],
    [
      "Jika ingin meniru kebiasaan kebersihan Ali, apa yang dilakukan pada pagi hari?",
      "Mencuci tangan dan membersihkan gigi",
      "Mengeringkan tangan tanpa mencuci",
      "Membasahi handuk tanpa membersihkan diri"
    ]
  ],
  "bathroom-SMA": [
    [
      "Apa yang digunakan Ali untuk memastikan dirinya bersih?",
      "Cermin",
      "Handuk",
      "Pasta gigi"
    ],
    [
      "Apa yang dilakukan dengan handuk setelah digunakan?",
      "Menggantungnya pada tempatnya",
      "Meletakkannya di lantai",
      "Memasukkannya ke wastafel"
    ],
    [
      "Mengapa Ali menjaga lantai tetap kering?",
      "Untuk mencegah orang terpeleset",
      "Agar tidak perlu mencuci tangan",
      "Agar cermin tidak digunakan"
    ]
  ],
  "dining-room-SMP": [
    [
      "Peralatan apa yang ada di atas meja menurut bacaan?",
      "Piring, sendok, dan gelas",
      "Buku, pena, dan penggaris",
      "Handuk, sabun, dan cermin"
    ],
    [
      "Apa yang dilakukan Salma setelah makan?",
      "Membersihkan meja",
      "Menyajikan makanan baru",
      "Membawa kursi keluar"
    ],
    [
      "Kebiasaan apa yang dapat diteladani dari keluarga tersebut?",
      "Makan bersama dan membantu menjaga kerapian",
      "Meninggalkan peralatan kotor di meja",
      "Mengambil kursi anggota lain"
    ]
  ],
  "dining-room-SMA": [
    [
      "Siapa yang membawa air?",
      "Anak-anak",
      "Ayah",
      "Ibu"
    ],
    [
      "Apa yang dibantu ayah saat makan bersama?",
      "Menyajikan makanan",
      "Membersihkan jendela",
      "Mencuci pakaian"
    ],
    [
      "Bagaimana waktu makan memperkuat hubungan keluarga?",
      "Berdialog dan bekerja sama merapikan peralatan",
      "Makan sendiri tanpa berkomunikasi",
      "Menyerahkan semua pekerjaan kepada ibu"
    ]
  ],
  "study-room-SMP": [
    [
      "Kapan Ahmad belajar di ruang belajar?",
      "Setelah Asar",
      "Sebelum Subuh",
      "Setelah Magrib"
    ],
    [
      "Untuk apa Ahmad menggunakan komputer?",
      "Mencari informasi singkat",
      "Memutar musik sepanjang waktu",
      "Bermain permainan"
    ],
    [
      "Jika sudah selesai belajar, apa tindakan yang sesuai dengan contoh Ahmad?",
      "Merapikan perlengkapan ke dalam tas",
      "Membiarkan buku terbuka di meja",
      "Meletakkan pena di lantai"
    ]
  ],
  "study-room-SMA": [
    [
      "Apa yang disusun Ahmad sebelum mengerjakan tugas?",
      "Daftar tugas",
      "Daftar belanja",
      "Jadwal perjalanan"
    ],
    [
      "Apa yang dilakukan Ahmad terhadap aplikasi yang tidak terkait pelajaran?",
      "Menutupnya",
      "Membukanya bersamaan",
      "Menggunakannya selama belajar"
    ],
    [
      "Bagaimana Ahmad menjaga fokus dan mengevaluasi hasil belajar?",
      "Membatasi gangguan dan meninjau catatan setelah selesai",
      "Membuka semua aplikasi dan menunda tugas",
      "Menyalin informasi tanpa membacanya kembali"
    ]
  ],
  "garage-SMP": [
    [
      "Di mana ayah meletakkan sepeda?",
      "Di samping mobil",
      "Di atas mobil",
      "Di luar pintu masuk"
    ],
    [
      "Di mana kunci disimpan?",
      "Dalam kotak kecil",
      "Di ban mobil",
      "Di kursi sepeda"
    ],
    [
      "Jika selesai masuk garasi, tindakan apa yang dicontohkan ayah?",
      "Menutup pintu garasi",
      "Membiarkan pintu terbuka",
      "Meletakkan kunci di jalan"
    ]
  ],
  "garage-SMA": [
    [
      "Apa yang diperiksa ayah sebelum bepergian?",
      "Ban dan jumlah bahan bakar",
      "Warna mobil dan kunci pintu",
      "Ukuran sepeda dan kotak"
    ],
    [
      "Bagaimana ayah menyimpan kunci?",
      "Di tempat yang mudah ditemukan",
      "Di jalur kendaraan",
      "Di tempat yang selalu berubah"
    ],
    [
      "Mengapa peralatan perlu dijauhkan dari jalur kendaraan?",
      "Agar kendaraan dapat bergerak tanpa hambatan",
      "Agar peralatan mudah terlindas",
      "Agar kunci sulit ditemukan"
    ]
  ],
  "garden-SMP": [
    [
      "Kapan Maryam menyiram tanaman?",
      "Setiap pagi",
      "Setiap tengah malam",
      "Setiap siang hari"
    ],
    [
      "Apa yang dilakukan Maryam terhadap daun kering?",
      "Mengumpulkannya dan membuangnya ke tempat sampah",
      "Meletakkannya di kursi",
      "Menyebarkannya di jalan"
    ],
    [
      "Kebiasaan apa yang membantu tanaman tetap terawat?",
      "Menyiram tanaman secara rutin",
      "Membiarkan tanaman tanpa air",
      "Membuang sampah di dekat bunga"
    ]
  ],
  "garden-SMA": [
    [
      "Di mana Maryam menanam bunga?",
      "Di tanah yang baik",
      "Di lantai rumah",
      "Di jalan beraspal"
    ],
    [
      "Bagaimana Maryam memberi air kepada tanaman?",
      "Dengan jumlah yang sesuai",
      "Sebanyak mungkin setiap saat",
      "Tanpa memperhatikan kebutuhan"
    ],
    [
      "Sikap apa yang dibutuhkan untuk merawat tanaman menurut bacaan?",
      "Kesabaran dan konsistensi",
      "Kecepatan tanpa keteraturan",
      "Mengganti tanaman setiap hari tanpa merawat"
    ]
  ],
  "laundry-room-SMP": [
    [
      "Apa yang dimasukkan bersama pakaian ke mesin cuci?",
      "Sabun dan air",
      "Setrika dan tali",
      "Piring dan sendok"
    ],
    [
      "Di mana ibu menjemur pakaian?",
      "Di tali jemuran",
      "Di dalam lemari",
      "Di dalam mesin cuci"
    ],
    [
      "Apa langkah yang sesuai setelah pakaian dicuci dan dijemur?",
      "Menyetrika kemeja",
      "Memasukkan pakaian basah ke lemari",
      "Menambahkan sabun pada pakaian yang sudah kering"
    ]
  ],
  "laundry-room-SMA": [
    [
      "Bagaimana ibu memisahkan pakaian sebelum mencuci?",
      "Menurut warna terang dan gelap",
      "Menurut pemilik kendaraan",
      "Menurut tempat penyimpanan"
    ],
    [
      "Kondisi apa yang dipilih untuk menjemur pakaian?",
      "Tempat terkena sinar matahari dan udara",
      "Tempat tertutup tanpa udara",
      "Dalam lemari yang gelap"
    ],
    [
      "Apa urutan yang tepat setelah pakaian kering?",
      "Menyetrika, melipat, lalu menyimpan",
      "Menyimpan, mencuci, lalu menjemur",
      "Melipat, membasahi, lalu menyimpan"
    ]
  ],
  "balcony-SMP": [
    [
      "Berapa jumlah kursi di balkon?",
      "Dua",
      "Tiga",
      "Empat"
    ],
    [
      "Ke arah mana Ahmad melihat?",
      "Jalan",
      "Dapur",
      "Garasi"
    ],
    [
      "Apa tindakan ibu ketika keluarga kembali masuk rumah?",
      "Menutup pintu",
      "Memindahkan kursi ke jalan",
      "Menaruh tanaman di jalur pintu"
    ]
  ],
  "balcony-SMA": [
    [
      "Apa yang diletakkan keluarga di balkon?",
      "Kursi nyaman dan pot tanaman",
      "Meja makan besar dan lemari",
      "Mesin cuci dan peralatan dapur"
    ],
    [
      "Kapan anggota keluarga duduk untuk berbincang?",
      "Sore hari",
      "Tengah malam",
      "Pagi sebelum Subuh"
    ],
    [
      "Bagaimana menjaga balkon tetap nyaman dan mudah dilalui?",
      "Membersihkan lantai dan membebaskan jalur dari barang",
      "Menumpuk pot di jalur masuk",
      "Membiarkan lantai kotor dan penuh barang"
    ]
  ],
  "hallway-SMP": [
    [
      "Apa yang terdapat di dinding lorong?",
      "Gambar dan jam",
      "Piring dan gelas",
      "Buku dan pena"
    ],
    [
      "Di mana Ahmad meletakkan sepatu?",
      "Rak dekat pintu",
      "Tengah lorong",
      "Di bawah jam"
    ],
    [
      "Mengapa lorong tidak sebaiknya dipenuhi barang?",
      "Agar orang dapat lewat tanpa terhalang",
      "Agar barang sulit ditemukan",
      "Agar lorong menjadi tempat menyimpan semua barang"
    ]
  ],
  "hallway-SMA": [
    [
      "Apa yang diletakkan keluarga di lorong?",
      "Karpet dan rak kecil sepatu",
      "Tempat tidur dan lemari besar",
      "Mesin cuci dan kompor"
    ],
    [
      "Apa yang dijaga keluarga selain menjauhkan perabot dari jalur?",
      "Pencahayaan",
      "Jumlah pintu",
      "Warna sepatu"
    ],
    [
      "Bagaimana penataan lorong mendukung keselamatan?",
      "Menyediakan jalur bebas hambatan dan cukup terang",
      "Menambah perabot di tengah jalur",
      "Mengurangi cahaya agar lorong lebih gelap"
    ]
  ],
  "taxi-stand-SMP": [
    [
      "Ke mana penumpang ingin pergi?",
      "Stasiun",
      "Pasar",
      "Sekolah"
    ],
    [
      "Apa yang ditanyakan penumpang kepada pengemudi?",
      "Ongkos perjalanan",
      "Harga kendaraan",
      "Nama penumpang lain"
    ],
    [
      "Apa yang perlu disampaikan kepada pengemudi agar perjalanan sesuai kebutuhan?",
      "Tujuan perjalanan yang jelas",
      "Warna kursi kesukaan",
      "Jumlah taksi di pangkalan"
    ]
  ],
  "taxi-stand-SMA": [
    [
      "Kapan penumpang menanyakan ongkos dan perkiraan waktu tiba?",
      "Sebelum naik",
      "Setelah tiba",
      "Setelah membayar"
    ],
    [
      "Apa yang dipastikan penumpang ketika menyebutkan tujuan?",
      "Pengemudi memahami alamat",
      "Pengemudi mengetahui nama teman",
      "Pengemudi memilih tujuan sendiri"
    ],
    [
      "Jika pengemudi belum memahami alamat, tindakan yang sesuai bacaan adalah ...",
      "Menjelaskan tujuan kembali sebelum berangkat",
      "Membiarkan pengemudi menebak arah",
      "Menyebutkan tujuan berbeda tanpa alasan"
    ]
  ],
  "bus-stop-SMP": [
    [
      "Siapa yang menunggu bus di halte?",
      "Para siswa",
      "Para dokter",
      "Para pedagang"
    ],
    [
      "Apa yang dibaca Ahmad pada papan informasi?",
      "Nomor bus dan tujuan",
      "Harga makanan dan minuman",
      "Nama pengemudi dan warna bus"
    ],
    [
      "Jika bus yang datang memiliki tujuan berbeda, apa yang sebaiknya dilakukan?",
      "Memeriksa informasi dan menunggu bus yang sesuai",
      "Naik tanpa memeriksa tujuan",
      "Mengikuti siswa lain tanpa melihat papan"
    ]
  ],
  "bus-stop-SMA": [
    [
      "Informasi apa yang dilihat penumpang sebelum memilih bus?",
      "Nomor rute dan waktu kedatangan",
      "Nama penumpang dan harga koper",
      "Jumlah kursi dan warna pintu"
    ],
    [
      "Di mana penumpang menunggu sampai bus berhenti sepenuhnya?",
      "Di belakang garis yang ditentukan",
      "Di depan bus",
      "Di tengah jalur kendaraan"
    ],
    [
      "Mengapa tiket perlu disimpan setelah naik?",
      "Agar dapat ditunjukkan jika diperlukan",
      "Agar tidak perlu memeriksa rute",
      "Agar bisa mengganti tujuan otomatis"
    ]
  ],
  "port-SMP": [
    [
      "Di mana penumpang menunggu sebelum diizinkan naik?",
      "Dekat dermaga",
      "Di gudang",
      "Di dalam kapal"
    ],
    [
      "Ke mana pekerja membawa barang dari kapal?",
      "Gudang",
      "Ruang tunggu",
      "Jalan raya"
    ],
    [
      "Apa tindakan penumpang yang mendukung keteraturan naik kapal?",
      "Menunggu izin petugas sebelum naik",
      "Menaiki kapal sebelum diizinkan",
      "Menghalangi pekerja yang membawa barang"
    ]
  ],
  "port-SMA": [
    [
      "Selain kapal penumpang, kapal apa yang disebut dalam bacaan?",
      "Kapal tanker minyak",
      "Kapal selam wisata",
      "Perahu nelayan kecil"
    ],
    [
      "Apa yang diperiksa petugas sebelum kapal bergerak?",
      "Dokumen pengiriman dan keamanan muatan",
      "Warna kapal dan nama penumpang",
      "Harga makanan dan jadwal wisata"
    ],
    [
      "Mengapa pengawasan fasilitas pelabuhan diperlukan secara berkelanjutan?",
      "Untuk mendukung keamanan dan keteraturan perpindahan muatan",
      "Untuk mengabaikan dokumen kapal",
      "Untuk menghapus pemeriksaan barang"
    ]
  ],
  "parking-SMP": [
    [
      "Apa yang dicari pengemudi saat masuk tempat parkir?",
      "Tempat kosong",
      "Pintu darurat",
      "Jalur pejalan kaki"
    ],
    [
      "Apa yang dibawa pengemudi setelah memarkir mobil?",
      "Kunci",
      "Ban",
      "Pompa"
    ],
    [
      "Mengapa kendaraan tidak boleh diparkir di depan pintu masuk?",
      "Agar akses masuk tidak terhalang",
      "Agar pengemudi tidak perlu membawa kunci",
      "Agar semua tempat kosong dapat ditutup"
    ]
  ],
  "parking-SMA": [
    [
      "Di mana mobil harus diparkir menurut bacaan?",
      "Di dalam garis yang ditentukan",
      "Di jalur pejalan kaki",
      "Di depan pintu darurat"
    ],
    [
      "Area apa yang dibiarkan kosong?",
      "Jalur pejalan kaki dan pintu darurat",
      "Seluruh tempat parkir",
      "Semua tempat bertanda parkir"
    ],
    [
      "Jika ruang parkir penuh, tindakan yang sesuai aturan adalah ...",
      "Mencari tempat yang diizinkan tanpa menghalangi jalur",
      "Memarkir di pintu darurat sebentar",
      "Memarkir di jalur pejalan kaki selama kendaraan lain lewat"
    ]
  ],
  "fuel-station-SMP": [
    [
      "Apa yang diminta pengemudi kepada petugas?",
      "Mengisi tangki dengan bahan bakar",
      "Mengganti ban",
      "Mencuci kaca"
    ],
    [
      "Alat apa yang digunakan petugas?",
      "Pompa",
      "Setrika",
      "Kunci roda"
    ],
    [
      "Apa yang dilakukan pengemudi sebelum melanjutkan perjalanan?",
      "Membayar pengisian bahan bakar",
      "Meminta petugas membuka ban",
      "Meninggalkan tangki tanpa pengisian"
    ]
  ],
  "fuel-station-SMA": [
    [
      "Mengapa pengemudi berhenti di SPBU?",
      "Bahan bakar mulai berkurang",
      "Ban baru dipasang",
      "Kendaraan telah diparkir di rumah"
    ],
    [
      "Apa yang dipastikan setelah tangki terisi?",
      "Tangki ditutup",
      "Ban dilepas",
      "Pompa dibawa pergi"
    ],
    [
      "Bagaimana pengemudi menerapkan keselamatan pengisian bahan bakar?",
      "Mematuhi petunjuk dan menjauhkan telepon dari area pengisian",
      "Mengabaikan petunjuk saat tangki terisi",
      "Menggunakan telepon di dekat pompa"
    ]
  ],
  "bridge-SMP": [
    [
      "Kapan pengemudi berhenti?",
      "Saat lampu merah",
      "Saat lampu hijau",
      "Setiap kali melihat bus"
    ],
    [
      "Bagaimana pejalan kaki menyeberang?",
      "Melalui jalur yang disediakan",
      "Di sembarang tempat",
      "Di jalur kendaraan tanpa melihat"
    ],
    [
      "Apa tindakan pengemudi ketika lampu berubah hijau?",
      "Bergerak dengan hati-hati",
      "Melaju tanpa memperhatikan sekitar",
      "Berhenti di tengah penyeberangan"
    ]
  ],
  "bridge-SMA": [
    [
      "Apa yang dihubungkan oleh jalan dan jembatan?",
      "Wilayah",
      "Ruang kelas",
      "Tempat duduk"
    ],
    [
      "Apa yang diperhatikan pengemudi terutama di tikungan dan jembatan?",
      "Lampu lalu lintas dan batas kecepatan",
      "Warna kendaraan lain",
      "Jumlah orang di halte"
    ],
    [
      "Apa hubungan kepatuhan aturan lalu lintas dengan keselamatan?",
      "Membantu mengurangi kecelakaan",
      "Membebaskan kendaraan dari batas kecepatan",
      "Menghapus kebutuhan jalur penyeberangan"
    ]
  ],
  "workshop-SMP": [
    [
      "Mengapa mobil dibawa ke bengkel?",
      "Bannya rusak",
      "Bahan bakarnya penuh",
      "Warnanya baru"
    ],
    [
      "Apa yang dilakukan montir sebelum menyerahkan mobil?",
      "Mencoba mobil setelah diperbaiki",
      "Mengganti semua peralatan",
      "Menyimpan mobil tanpa memeriksa"
    ],
    [
      "Mengapa montir perlu mencoba mobil setelah perbaikan?",
      "Untuk memeriksa hasil perbaikan",
      "Untuk mengabaikan kerusakan yang tersisa",
      "Untuk menunda penyerahan tanpa tujuan"
    ]
  ],
  "workshop-SMA": [
    [
      "Apa yang didengarkan montir sebelum memeriksa kendaraan?",
      "Penjelasan pengemudi tentang masalah",
      "Pengumuman jadwal bus",
      "Percakapan tentang harga makanan"
    ],
    [
      "Apa yang dijelaskan montir setelah menemukan penyebab masalah?",
      "Tindakan dan perkiraan biaya",
      "Warna kendaraan dan jumlah kursi",
      "Tujuan perjalanan dan nomor rute"
    ],
    [
      "Apa tindakan penting sebelum kendaraan dikembalikan?",
      "Memastikan kendaraan aman digunakan",
      "Menyerahkan kendaraan sebelum pemeriksaan selesai",
      "Mengabaikan penjelasan kerusakan"
    ]
  ],
  "bicycle-station-SMP": [
    [
      "Apa yang diambil Hasan untuk perlindungan?",
      "Helm",
      "Kunci mobil",
      "Tas belanja"
    ],
    [
      "Di mana Hasan mengendarai sepedanya?",
      "Jalur khusus sepeda",
      "Jalur mobil",
      "Trotoar yang tidak ditentukan"
    ],
    [
      "Mengapa Hasan memilih jalur khusus daripada jalur mobil?",
      "Agar dapat bersepeda lebih aman",
      "Agar dapat bersaing dengan mobil",
      "Agar tidak perlu memperhatikan aturan"
    ]
  ],
  "bicycle-station-SMA": [
    [
      "Untuk perjalanan seperti apa stasiun sepeda sesuai?",
      "Jarak pendek",
      "Penerbangan antarkota",
      "Pelayaran antarnegara"
    ],
    [
      "Apa yang diperiksa pengguna sebelum berangkat?",
      "Rem dan ban",
      "Warna helm dan ukuran tas",
      "Nomor kendaraan bermotor"
    ],
    [
      "Bagaimana penyewaan sepeda dapat membantu pilihan transportasi?",
      "Mengurangi ketergantungan pada mobil untuk perjalanan tertentu",
      "Mengharuskan penggunaan mobil untuk semua perjalanan",
      "Menghilangkan kebutuhan pemeriksaan kendaraan"
    ]
  ]
}
const application: Record<string, Authored> = {
  "school-SMP": [
    "Kamu ingin bertanya kepada teman kapan ia pergi ke sekolah. Pilih pertanyaan Arab yang sesuai.",
    "مَتَى تَذْهَبُ إِلَى الْمَدْرَسَةِ؟",
    "أَيْنَ تَقَعُ الْمَدْرَسَةُ؟",
    "مَعَ مَنْ تَدْرُسُ؟"
  ],
  "school-SMA": [
    "Pilih ungkapan yang menyampaikan bahwa sekolah membentuk tanggung jawab, bukan hanya pengetahuan.",
    "تُسَاهِمُ الْمَدْرَسَةُ فِي تَكْوِينِ مَسْؤُولِيَّةِ الطَّالِبِ.",
    "تَقْتَصِرُ الْمَدْرَسَةُ عَلَى تَقْدِيمِ الْمَعْلُومَاتِ.",
    "يَذْهَبُ الطَّالِبُ إِلَى الْمَكْتَبَةِ لِلْقِرَاءَةِ."
  ],
  "canteen-SMP": [
    "Kamu ingin menanyakan harga makanan kepada penjual. Apa yang kamu ucapkan?",
    "كَمْ سِعْرُ هَذَا الطَّعَامِ؟",
    "مَاذَا تَأْكُلُ؟",
    "أَيْنَ تَجْلِسُ؟"
  ],
  "canteen-SMA": [
    "Pilih kalimat Arab yang menyatakan tujuan memeriksa bahan makanan sebelum memesan.",
    "أَسْأَلُ عَنِ الْمُكَوِّنَاتِ لِاخْتِيَارِ وَجْبَةٍ مُنَاسِبَةٍ.",
    "أَسْأَلُ عَنِ السِّعْرِ لِمَعْرِفَةِ الثَّمَنِ.",
    "أَجْلِسُ مَعَ أَصْدِقَائِي بَعْدَ الدَّفْعِ."
  ],
  "classroom-SMP": [
    "Kamu belum memahami arti sebuah kata. Ungkapan mana yang sesuai untuk meminta bantuan guru?",
    "مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟",
    "مَتَى تَنْتَهِي الْحِصَّةُ؟",
    "أَيْنَ كِتَابُكَ؟"
  ],
  "classroom-SMA": [
    "Pilih kalimat yang mengungkapkan hubungan antara persiapan awal dan kesiapan belajar.",
    "أُرَاجِعُ الْمُلَاحَظَاتِ قَبْلَ الدَّرْسِ لِأَسْتَعِدَّ لَهُ.",
    "أَكْتُبُ الْوَاجِبَ بَعْدَ نِهَايَةِ الْحِصَّةِ.",
    "يَكْتُبُ الْمُعَلِّمُ عَلَى السَّبُّورَةِ."
  ],
  "library-SMP": [
    "Kamu ingin meminjam buku mengenai hewan. Pilih permintaan yang tepat.",
    "أُرِيدُ أَنْ أَسْتَعِيرَ كِتَابًا عَنِ الْحَيَوَانَاتِ.",
    "أُرِيدُ أَنْ أُعِيدَ هَذَا الْكِتَابَ.",
    "أُرِيدُ أَنْ أَقْرَأَ عَنِ النَّبَاتَاتِ."
  ],
  "library-SMA": [
    "Pilih pernyataan yang menyatakan tujuan mencatat sumber informasi.",
    "أُسَجِّلُ الْمَصْدَرَ حَتَّى أَسْتَطِيعَ الرُّجُوعَ إِلَيْهِ.",
    "أُعِيدُ الْكِتَابَ بَعْدَ انْتِهَاءِ مُدَّةِ الْإِعَارَةِ.",
    "أَخْتَارُ مَكَانًا هَادِئًا لِلْقِرَاءَةِ."
  ],
  "home-SMP": [
    "Pilih kalimat untuk menyatakan bahwa kamu membantu ibu menata meja.",
    "أُسَاعِدُ أُمِّي فِي تَرْتِيبِ الْمَائِدَةِ.",
    "أُسَاعِدُ أَبِي فِي الْعَمَلِ.",
    "أَجْلِسُ مَعَ أَخِي فِي غُرْفَةِ النَّوْمِ."
  ],
  "home-SMA": [
    "Bagaimana menyatakan bahwa kenyamanan rumah bergantung pada kerja sama keluarga?",
    "تَعْتَمِدُ رَاحَةُ الْبَيْتِ عَلَى تَعَاوُنِ الْأُسْرَةِ.",
    "تَعْتَمِدُ رَاحَةُ الْبَيْتِ عَلَى كِبَرِ الْمَسَاحَةِ فَقَطْ.",
    "يَعْتَمِدُ حَسَنٌ عَلَى أُخْتِهِ فِي كُلِّ الْمَهَامِّ."
  ],
  "market-SMP": [
    "Kamu ingin membeli satu kilogram apel. Pilih ungkapan yang tepat.",
    "أُرِيدُ كِيلُوغْرَامًا مِنَ التُّفَّاحِ.",
    "أُرِيدُ كِيلُوغْرَامًا مِنَ الْمَوْزِ.",
    "أُرِيدُ تُفَّاحَتَيْنِ."
  ],
  "market-SMA": [
    "Pilih kalimat yang mengungkapkan kebiasaan membandingkan kualitas dengan harga.",
    "أُقَارِنُ الْجَوْدَةَ بِالسِّعْرِ قَبْلَ الشِّرَاءِ.",
    "أَشْتَرِي الْمُنْتَجَ قَبْلَ قِرَاءَةِ السِّعْرِ.",
    "أَحْمِلُ الْبَضَائِعَ بَعْدَ الشِّرَاءِ."
  ],
  "mosque-SMP": [
    "Pilih kalimat untuk mengingatkan teman agar masuk masjid dengan tenang.",
    "اُدْخُلِ الْمَسْجِدَ بِهُدُوءٍ.",
    "اُخْرُجْ مِنَ الْمَسْجِدِ بِسُرْعَةٍ.",
    "ضَعْ حِذَاءَكَ فِي الْمَكَانِ الْمُخَصَّصِ."
  ],
  "mosque-SMA": [
    "Pilih ungkapan yang menjelaskan penghormatan terhadap hak orang lain saat beribadah.",
    "نُحَافِظُ عَلَى الْهُدُوءِ احْتِرَامًا لِلْمُتَعَبِّدِينَ.",
    "نَقْرَأُ الْقُرْآنَ بَعْدَ الصَّلَاةِ.",
    "نَضَعُ الْمَصَاحِفَ عَلَى الرُّفُوفِ."
  ],
  "hospital-SMP": [
    "Bagaimana Ahmad menyampaikan bahwa perutnya sakit?",
    "أَشْعُرُ بِأَلَمٍ فِي بَطْنِي.",
    "أَشْعُرُ بِأَلَمٍ فِي رَأْسِي.",
    "أَشْعُرُ بِالتَّعَبِ فَقَطْ."
  ],
  "hospital-SMA": [
    "Pilih pertanyaan yang digunakan dokter untuk mengetahui kapan nyeri mulai muncul.",
    "مَتَى بَدَأَ الْأَلَمُ؟",
    "أَيْنَ تَشْعُرُ بِالْأَلَمِ؟",
    "مَاذَا تَنَاوَلْتَ مِنَ الطَّعَامِ؟"
  ],
  "park-SMP": [
    "Pilih kalimat ajakan membuang sampah pada tempatnya.",
    "هَيَّا نَضَعِ الْمُخَلَّفَاتِ فِي سَلَّةِ الْمُهْمَلَاتِ.",
    "هَيَّا نَجْلِسْ تَحْتَ الشَّجَرَةِ.",
    "هَيَّا نَمْشِ فِي الْحَدِيقَةِ."
  ],
  "park-SMA": [
    "Pilih ungkapan yang menunjukkan bahwa menjaga taman adalah tanggung jawab seluruh pengunjung.",
    "الْمُحَافَظَةُ عَلَى الْحَدِيقَةِ مَسْؤُولِيَّةُ جَمِيعِ الزُّوَّارِ.",
    "الْحَدِيقَةُ مَكَانٌ لِلرَّاحَةِ وَالرِّيَاضَةِ.",
    "يَجْلِسُ الزُّوَّارُ عَلَى الْمَقَاعِدِ."
  ],
  "station-SMP": [
    "Kamu ingin menanyakan nomor peron kereta. Pilih pertanyaan yang sesuai.",
    "مَا رَقْمُ الرَّصِيفِ؟",
    "مَا رَقْمُ الْعَرَبَةِ؟",
    "مَتَى يُغَادِرُ الْقِطَارُ؟"
  ],
  "station-SMA": [
    "Pilih pertanyaan yang tepat untuk mengonfirmasi perubahan waktu keberangkatan.",
    "هَلْ تَغَيَّرَ مَوْعِدُ الْمُغَادَرَةِ؟",
    "هَلْ هَذَا هُوَ الرَّصِيفُ الصَّحِيحُ؟",
    "هَلْ حَمَلْتَ جَمِيعَ الْأَمْتِعَةِ؟"
  ],
  "restaurant-SMP": [
    "Ayah ingin meminta tagihan. Apa yang tepat diucapkan kepada pelayan?",
    "الْحِسَابَ، مِنْ فَضْلِكَ.",
    "قَائِمَةَ الطَّعَامِ، مِنْ فَضْلِكَ.",
    "كَأْسًا مِنَ الْمَاءِ، مِنْ فَضْلِكَ."
  ],
  "restaurant-SMA": [
    "Bagaimana bertanya secara sopan tentang bahan suatu hidangan?",
    "مَا مُكَوِّنَاتُ هَذِهِ الْوَجْبَةِ، مِنْ فَضْلِكَ؟",
    "كَمْ ثَمَنُ هَذِهِ الْوَجْبَةِ؟",
    "مَتَى تَجْهَزُ هَذِهِ الْوَجْبَةُ؟"
  ],
  "beach-SMP": [
    "Kamu ingin menggambarkan keadaan laut yang tenang. Pilih kalimat yang sesuai.",
    "الْبَحْرُ هَادِئٌ.",
    "الْبَحْرُ هَائِجٌ.",
    "الْجَوُّ مُمْطِرٌ."
  ],
  "beach-SMA": [
    "Pilih kalimat peringatan agar tidak berenang di area yang dilarang.",
    "لَا تَسْبَحْ فِي الْمَنْطِقَةِ الْمَمْنُوعَةِ.",
    "لَا تَتْرُكْ أَمْتِعَتَكَ عَلَى الشَّاطِئِ.",
    "اِجْمَعِ الْمُخَلَّفَاتِ قَبْلَ الْمُغَادَرَةِ."
  ],
  "airport-SMP": [
    "Salma belum mengetahui nomor gerbang keberangkatan. Apa yang dapat ia tanyakan?",
    "مَا رَقْمُ بَوَّابَةِ الصُّعُودِ؟",
    "مَا رَقْمُ جَوَازِ السَّفَرِ؟",
    "كَمْ ثَمَنُ التَّذْكِرَةِ؟"
  ],
  "airport-SMA": [
    "Pilih pertanyaan yang tepat ketika penumpang ingin memastikan apakah penerbangannya tertunda.",
    "هَلْ تَأَخَّرَتِ الرِّحْلَةُ؟",
    "هَلْ سَلَّمْتَ جَوَازَ السَّفَرِ؟",
    "هَلْ هَذِهِ حَقِيبَتُكَ؟"
  ],
  "bus-terminal-SMP": [
    "Yusuf ingin mengetahui waktu keberangkatan bus. Pertanyaan mana yang tepat?",
    "مَتَى تُغَادِرُ الْحَافِلَةُ؟",
    "أَيْنَ تَذْهَبُ الْحَافِلَةُ؟",
    "كَمْ ثَمَنُ التَّذْكِرَةِ؟"
  ],
  "bus-terminal-SMA": [
    "Kamu ingin menanyakan jumlah bagasi yang diperbolehkan. Pilih pertanyaan yang sesuai.",
    "مَا حَدُّ الْأَمْتِعَةِ الْمَسْمُوحُ بِهَا؟",
    "مَا رَقْمُ مَقْعَدِي؟",
    "مَتَى تَصِلُ الْحَافِلَةُ؟"
  ],
  "pharmacy-SMP": [
    "Maryam ingin bertanya kapan obat diminum. Pilih pertanyaan bahasa Arab yang sesuai.",
    "مَتَى أَتَنَاوَلُ هَذَا الدَّوَاءَ؟",
    "أَيْنَ أَحْفَظُ هَذَا الدَّوَاءَ؟",
    "مَا اسْمُ هَذَا الدَّوَاءِ؟"
  ],
  "pharmacy-SMA": [
    "Pilih pertanyaan untuk memastikan apakah obat harus disimpan di tempat sejuk.",
    "هَلْ يَجِبُ حِفْظُ الدَّوَاءِ فِي مَكَانٍ بَارِدٍ؟",
    "هَلْ يَجِبُ قِرَاءَةُ اسْمِ الدَّوَاءِ؟",
    "مَا مُدَّةُ اسْتِعْمَالِ الدَّوَاءِ؟"
  ],
  "clinic-SMP": [
    "Bagaimana Khalid menyatakan bahwa ia sakit kepala dan lelah?",
    "أَشْعُرُ بِالصُّدَاعِ وَالتَّعَبِ.",
    "أَشْعُرُ بِأَلَمٍ فِي بَطْنِي.",
    "أَشْعُرُ بِالرَّاحَةِ وَالنَّشَاطِ."
  ],
  "clinic-SMA": [
    "Pilih kalimat yang menyatakan bahwa sakit kepala telah berlangsung selama dua hari sebagai contoh jawaban pasien.",
    "أُعَانِي مِنَ الصُّدَاعِ مُنْذُ يَوْمَيْنِ.",
    "سَأَذْهَبُ إِلَى الْعِيَادَةِ بَعْدَ يَوْمَيْنِ.",
    "أُرِيدُ أَنْ أَرْتَاحَ يَوْمًا وَاحِدًا."
  ],
  "playground-SMP": [
    "Bagaimana mengajak teman bekerja sama untuk mencetak gol?",
    "هَيَّا نَتَعَاوَنْ لِتَسْجِيلِ هَدَفٍ.",
    "هَيَّا نَجْمَعِ الْكُرَاتِ فِي الْمَخْزَنِ.",
    "هَيَّا نَشْرَبِ الْمَاءَ."
  ],
  "playground-SMA": [
    "Pilih ungkapan yang menekankan penghormatan terhadap keputusan wasit.",
    "يَجِبُ أَنْ نَحْتَرِمَ قَرَارَ الْحَكَمِ.",
    "يَجِبُ أَنْ نُقَسِّمَ الْفَرِيقَ.",
    "يَجِبُ أَنْ نُرَتِّبَ الْمُعَدَّاتِ."
  ],
  "living-room-SMP": [
    "Kamu ingin menyatakan bahwa keluarga berkumpul setelah makan malam. Pilih kalimat yang sesuai.",
    "تَجْتَمِعُ الْأُسْرَةُ بَعْدَ الْعَشَاءِ.",
    "تَجْتَمِعُ الْأُسْرَةُ قَبْلَ الْفُطُورِ.",
    "تَجْتَمِعُ الْأُسْرَةُ أَثْنَاءَ الدَّرْسِ."
  ],
  "living-room-SMA": [
    "Pilih usulan yang mendukung percakapan langsung saat berkumpul bersama keluarga.",
    "لِنُقَلِّلْ مِنِ اسْتِخْدَامِ الْهَوَاتِفِ أَثْنَاءَ اللِّقَاءِ.",
    "لِنَقْرَأْ رَسَائِلَ الْهَوَاتِفِ طَوَالَ اللِّقَاءِ.",
    "لِنُؤَجِّلِ الْحَدِيثَ إِلَى يَوْمٍ آخَرَ."
  ],
  "kitchen-SMP": [
    "Laila ingin menawarkan bantuan mengambil piring. Pilih ungkapan yang sesuai.",
    "هَلْ أُسَاعِدُكِ فِي إِحْضَارِ الْأَطْبَاقِ؟",
    "هَلْ أَغْسِلُ الْخُضْرَوَاتِ؟",
    "هَلْ أَمْسَحُ الْمَائِدَةَ؟"
  ],
  "kitchen-SMA": [
    "Pilih kalimat yang menyatakan pentingnya menyiapkan bahan sebelum memasak.",
    "يَجِبُ تَجْهِيزُ الْمُكَوِّنَاتِ قَبْلَ الطَّهْيِ.",
    "يَجِبُ تَنْظِيفُ الْمَطْبَخِ بَعْدَ الطَّهْيِ.",
    "يَجِبُ وَضْعُ الطَّعَامِ عَلَى الْمَائِدَةِ."
  ],
  "supermarket-SMP": [
    "Dina ingin meminta bukti pembayaran. Apa ungkapan yang sesuai?",
    "الْإِيصَالَ، مِنْ فَضْلِكَ.",
    "عَرَبَةَ التَّسَوُّقِ، مِنْ فَضْلِكَ.",
    "قَائِمَةَ الْمُشْتَرَيَاتِ، مِنْ فَضْلِكَ."
  ],
  "supermarket-SMA": [
    "Pilih pertanyaan yang digunakan untuk memeriksa tanggal kedaluwarsa produk.",
    "مَتَى تَنْتَهِي صَلَاحِيَّةُ هَذَا الْمُنْتَجِ؟",
    "كَمْ ثَمَنُ هَذَا الْمُنْتَجِ؟",
    "مَا اسْمُ الشَّرِكَةِ؟"
  ],
  "bedroom-SMP": [
    "Bagaimana menyatakan bahwa kamu merapikan tempat tidur setiap pagi?",
    "أُرَتِّبُ سَرِيرِي كُلَّ صَبَاحٍ.",
    "أَفْتَحُ النَّافِذَةَ كُلَّ مَسَاءٍ.",
    "أَضَعُ مَلَابِسِي فِي الْخِزَانَةِ."
  ],
  "bedroom-SMA": [
    "Pilih ungkapan yang menyatakan tujuan mematikan lampu sebelum tidur.",
    "أُطْفِئُ الْمِصْبَاحَ قَبْلَ النَّوْمِ لِأَسْتَرِيحَ.",
    "أُشَغِّلُ الْمِصْبَاحَ فِي اللَّيْلِ لِأَقْرَأَ.",
    "أَفْتَحُ النَّافِذَةَ لِيَدْخُلَ الْهَوَاءُ."
  ],
  "bathroom-SMP": [
    "Bagaimana mengatakan bahwa kamu menyikat gigi setiap pagi?",
    "أُنَظِّفُ أَسْنَانِي كُلَّ صَبَاحٍ.",
    "أَغْسِلُ يَدَيَّ كُلَّ صَبَاحٍ.",
    "أُجَفِّفُ وَجْهِي بِالْمِنْشَفَةِ."
  ],
  "bathroom-SMA": [
    "Pilih kalimat peringatan agar lantai basah tidak menyebabkan orang terpeleset.",
    "يَجِبُ تَجْفِيفُ الْأَرْضِيَّةِ حَتَّى لَا يَنْزَلِقَ أَحَدٌ.",
    "يَجِبُ غَسْلُ الْيَدَيْنِ قَبْلَ الطَّعَامِ.",
    "يَجِبُ تَعْلِيقُ الْمِنْشَفَةِ فِي مَكَانِهَا."
  ],
  "dining-room-SMP": [
    "Kamu ingin meminta segelas air saat makan. Pilih ungkapan yang tepat.",
    "كَأْسًا مِنَ الْمَاءِ، مِنْ فَضْلِكَ.",
    "مِلْعَقَةً، مِنْ فَضْلِكَ.",
    "طَبَقًا مِنَ الطَّعَامِ، مِنْ فَضْلِكَ."
  ],
  "dining-room-SMA": [
    "Pilih kalimat yang mengajak semua anggota keluarga membantu setelah makan.",
    "لِنَتَعَاوَنْ عَلَى تَنْظِيفِ غُرْفَةِ الطَّعَامِ بَعْدَ الْأَكْلِ.",
    "لِنَجْلِسْ حَوْلَ الْمَائِدَةِ قَبْلَ الْأَكْلِ.",
    "لِنُحَضِّرِ الْمَاءَ قَبْلَ الْأَكْلِ."
  ],
  "study-room-SMP": [
    "Pilih kalimat yang menyatakan bahwa kamu mencari informasi menggunakan komputer.",
    "أَبْحَثُ عَنِ الْمَعْلُومَاتِ بِالْحَاسُوبِ.",
    "أَكْتُبُ فِي الدَّفْتَرِ بِالْقَلَمِ.",
    "أَضَعُ الْكِتَابَ فِي الْحَقِيبَةِ."
  ],
  "study-room-SMA": [
    "Pilih kalimat yang mengungkapkan strategi menghindari gangguan saat belajar.",
    "أُغْلِقُ التَّطْبِيقَاتِ الَّتِي لَا تَتَعَلَّقُ بِالدَّرْسِ.",
    "أَفْتَحُ التَّطْبِيقَاتِ كُلَّهَا أَثْنَاءَ الدَّرْسِ.",
    "أَكْتُبُ الْمُلَاحَظَاتِ بَعْدَ الْبَحْثِ."
  ],
  "garage-SMP": [
    "Kamu ingin bertanya di mana kunci mobil berada. Pilih pertanyaan yang tepat.",
    "أَيْنَ مِفْتَاحُ السَّيَّارَةِ؟",
    "أَيْنَ الدَّرَّاجَةُ؟",
    "مَتَى يَخْرُجُ الْأَبُ؟"
  ],
  "garage-SMA": [
    "Pilih petunjuk agar peralatan tidak menghalangi jalur kendaraan.",
    "أَبْعِدِ الْأَدَوَاتِ عَنْ مَمَرِّ السَّيَّارَاتِ.",
    "ضَعِ الْمَفَاتِيحَ فِي مَكَانٍ وَاضِحٍ.",
    "اِفْحَصِ الْإِطَارَاتِ قَبْلَ السَّفَرِ."
  ],
  "garden-SMP": [
    "Pilih kalimat yang menyatakan bahwa bunga disiram pada pagi hari.",
    "تُسْقَى الْأَزْهَارُ فِي الصَّبَاحِ.",
    "تُجْمَعُ الْأَوْرَاقُ فِي الْمَسَاءِ.",
    "تَجْلِسُ الْأُسْرَةُ فِي الْحَدِيقَةِ."
  ],
  "garden-SMA": [
    "Pilih ungkapan yang menganjurkan penggunaan air secukupnya saat merawat tanaman.",
    "اِسْقِ النَّبَاتَاتِ بِكَمِّيَّةٍ مُنَاسِبَةٍ مِنَ الْمَاءِ.",
    "اِجْمَعِ الْأَوْرَاقَ الْجَافَّةَ.",
    "اِزْرَعِ الْأَزْهَارَ فِي التُّرْبَةِ."
  ],
  "laundry-room-SMP": [
    "Bagaimana menyatakan bahwa kamu menjemur pakaian setelah mencucinya?",
    "أَنْشُرُ الْمَلَابِسَ بَعْدَ غَسْلِهَا.",
    "أَكْوِي الْمَلَابِسَ قَبْلَ غَسْلِهَا.",
    "أَضَعُ الْمَلَابِسَ فِي الْغَسَّالَةِ."
  ],
  "laundry-room-SMA": [
    "Pilih instruksi yang memisahkan pakaian menurut warnanya sebelum mencuci.",
    "اِفْصِلِ الْمَلَابِسَ الْفَاتِحَةَ عَنِ الدَّاكِنَةِ قَبْلَ الْغَسْلِ.",
    "اِطْوِ الْمَلَابِسَ بَعْدَ الْكَيِّ.",
    "اِنْشُرِ الْمَلَابِسَ فِي مَكَانٍ مُشْمِسٍ."
  ],
  "balcony-SMP": [
    "Bagaimana menyatakan bahwa kamu menikmati udara di balkon?",
    "أَسْتَمْتِعُ بِالْهَوَاءِ فِي الشُّرْفَةِ.",
    "أَجْلِسُ فِي الْمَطْبَخِ.",
    "أُغْلِقُ بَابَ الْبَيْتِ."
  ],
  "balcony-SMA": [
    "Pilih kalimat larangan meletakkan barang di jalur yang dilalui.",
    "لَا تَضَعِ الْأَشْيَاءَ فِي الْمَمَرِّ.",
    "لَا تَفْتَحِ الْبَابَ فِي اللَّيْلِ.",
    "لَا تَجْلِسْ عَلَى الْكُرْسِيِّ."
  ],
  "hallway-SMP": [
    "Kamu ingin mengingatkan teman agar menyimpan sepatu di rak. Pilih ungkapan yang sesuai.",
    "ضَعْ حِذَاءَكَ عَلَى الرَّفِّ.",
    "ضَعْ حَقِيبَتَكَ عَلَى الْمَكْتَبِ.",
    "ضَعْ سَاعَتَكَ عَلَى الْجِدَارِ."
  ],
  "hallway-SMA": [
    "Pilih kalimat yang menyatakan tujuan menjaga lorong bebas perabot.",
    "نُبْعِدُ الْأَثَاثَ عَنِ الْمَمَرِّ حَتَّى لَا يَتَعَثَّرَ أَحَدٌ.",
    "نَضَعُ الْأَحْذِيَةَ عَلَى الرَّفِّ قُرْبَ الْبَابِ.",
    "نُضِيءُ الْمَمَرَّ فِي اللَّيْلِ."
  ],
  "taxi-stand-SMP": [
    "Kamu ingin menanyakan ongkos taksi ke stasiun. Pilih pertanyaan yang sesuai.",
    "كَمِ الْأُجْرَةُ إِلَى الْمَحَطَّةِ؟",
    "مَتَى يَصِلُ الْقِطَارُ؟",
    "أَيْنَ مَوْقِفُ سَيَّارَاتِ الْأُجْرَةِ؟"
  ],
  "taxi-stand-SMA": [
    "Pilih pertanyaan untuk memastikan pengemudi memahami alamat tujuan.",
    "هَلْ فَهِمْتَ الْعُنْوَانَ؟",
    "هَلْ دَفَعْتَ الْأُجْرَةَ؟",
    "مَتَى وَصَلْتَ إِلَى الْمَوْقِفِ؟"
  ],
  "bus-stop-SMP": [
    "Kamu ingin mengetahui tujuan bus sebelum naik. Pilih pertanyaan yang tepat.",
    "إِلَى أَيْنَ تَذْهَبُ هَذِهِ الْحَافِلَةُ؟",
    "مَا رَقْمُ هَذِهِ الْحَافِلَةِ؟",
    "مَتَى تَصِلُ الْحَافِلَةُ؟"
  ],
  "bus-stop-SMA": [
    "Pilih instruksi yang meminta penumpang menunggu sampai bus benar-benar berhenti.",
    "اِنْتَظِرْ حَتَّى تَتَوَقَّفَ الْحَافِلَةُ تَمَامًا.",
    "اِحْتَفِظْ بِتَذْكِرَتِكَ.",
    "اِقْرَأْ رَقْمَ الْمَسَارِ قَبْلَ الرُّكُوبِ."
  ],
  "port-SMP": [
    "Pilih kalimat yang menyatakan bahwa penumpang menunggu izin untuk naik kapal.",
    "يَنْتَظِرُ الْمُسَافِرُونَ الْإِذْنَ لِلصُّعُودِ إِلَى السَّفِينَةِ.",
    "يَنْقُلُ الْعُمَّالُ الْبَضَائِعَ إِلَى الْمَخْزَنِ.",
    "يَنْظُرُ الْأَطْفَالُ إِلَى الْقَوَارِبِ."
  ],
  "port-SMA": [
    "Pilih kalimat yang menunjukkan tujuan pemeriksaan muatan sebelum kapal berangkat.",
    "يَفْحَصُ الْمُوَظَّفُ الْحُمُولَةَ لِضَمَانِ سَلَامَتِهَا.",
    "يَنْتَظِرُ الْمُسَافِرُ عَلَى الرَّصِيفِ.",
    "تَصِلُ السَّفِينَةُ إِلَى الْمِينَاءِ فِي الصَّبَاحِ."
  ],
  "parking-SMP": [
    "Pilih kalimat larangan memarkir mobil di depan pintu masuk.",
    "لَا تَقِفْ بِالسَّيَّارَةِ أَمَامَ الْمَدْخَلِ.",
    "لَا تَتْرُكْ مِفْتَاحَكَ فِي السَّيَّارَةِ.",
    "اِبْحَثْ عَنْ مَكَانٍ فَارِغٍ."
  ],
  "parking-SMA": [
    "Pilih instruksi yang menjaga jalur pejalan kaki tetap kosong.",
    "اُتْرُكْ مَمَرَّ الْمُشَاةِ خَالِيًا.",
    "أَوْقِفِ السَّيَّارَةَ دَاخِلَ الْخُطُوطِ.",
    "اِتَّبِعِ الْإِشَارَاتِ عِنْدَ الدُّخُولِ."
  ],
  "fuel-station-SMP": [
    "Pengemudi meminta petugas mengisi tangki. Pilih ungkapan yang sesuai.",
    "اِمْلَأِ الْخَزَّانَ بِالْوَقُودِ، مِنْ فَضْلِكَ.",
    "اِفْحَصِ الْإِطَارَاتِ، مِنْ فَضْلِكَ.",
    "اِفْتَحِ الْبَابَ، مِنْ فَضْلِكَ."
  ],
  "fuel-station-SMA": [
    "Pilih kalimat yang meminta pengemudi memastikan penutup tangki tertutup setelah pengisian.",
    "تَأَكَّدْ مِنْ إِغْلَاقِ الْخَزَّانِ بَعْدَ تَعْبِئَتِهِ.",
    "اِخْتَرْ نَوْعَ الْوَقُودِ قَبْلَ التَّعْبِئَةِ.",
    "اِدْفَعِ الثَّمَنَ قَبْلَ الْمُغَادَرَةِ."
  ],
  "bridge-SMP": [
    "Bagaimana mengingatkan pengemudi untuk berhenti saat lampu merah menyala?",
    "تَوَقَّفْ عِنْدَ الْإِشَارَةِ الْحَمْرَاءِ.",
    "تَحَرَّكْ عِنْدَ الْإِشَارَةِ الْخَضْرَاءِ.",
    "اِعْبُرِ الطَّرِيقَ بِحَذَرٍ."
  ],
  "bridge-SMA": [
    "Pilih ungkapan yang menjelaskan tujuan mematuhi batas kecepatan.",
    "نَلْتَزِمُ بِحَدِّ السُّرْعَةِ لِلْحَدِّ مِنَ الْحَوَادِثِ.",
    "نَسْتَخْدِمُ الْجِسْرَ لِلِانْتِقَالِ بَيْنَ الْمَنَاطِقِ.",
    "نَنْتَظِرُ الْحَافِلَةَ فِي الْمَوْقِفِ."
  ],
  "workshop-SMP": [
    "Kamu ingin memberi tahu montir bahwa ban mobil rusak. Pilih kalimat yang tepat.",
    "إِطَارُ السَّيَّارَةِ تَالِفٌ.",
    "مُحَرِّكُ السَّيَّارَةِ تَالِفٌ.",
    "خَزَّانُ الْوَقُودِ فَارِغٌ."
  ],
  "workshop-SMA": [
    "Pilih pertanyaan yang tepat untuk meminta perkiraan biaya perbaikan.",
    "كَمْ تَكْلِفَةُ الْإِصْلَاحِ التَّقْرِيبِيَّةُ؟",
    "مَتَى بَدَأَ الْعُطْلُ؟",
    "هَلْ فَحَصْتَ الْمَكَابِحَ؟"
  ],
  "bicycle-station-SMP": [
    "Kamu ingin menyewa sepeda dan meminta helm. Pilih ungkapan yang sesuai.",
    "أُرِيدُ أَنْ أَسْتَأْجِرَ دَرَّاجَةً وَآخُذَ خُوذَةً.",
    "أُرِيدُ أَنْ أَشْتَرِيَ سَيَّارَةً.",
    "أُرِيدُ أَنْ أُعِيدَ الدَّرَّاجَةَ فَقَطْ."
  ],
  "bicycle-station-SMA": [
    "Pilih instruksi untuk memeriksa rem dan ban sebelum bersepeda.",
    "اِفْحَصِ الْمَكَابِحَ وَالْإِطَارَاتِ قَبْلَ الِانْطِلَاقِ.",
    "اِرْتَدِ الْخُوذَةَ أَثْنَاءَ الرُّكُوبِ.",
    "اِسْتَخْدِمِ الْمَسَارَ الْمُخَصَّصَ لِلدَّرَّاجَاتِ."
  ]
}
const fingerprints: Record<string, number> = {
  "school-SMP": 1569824615,
  "school-SMA": 1243854498,
  "canteen-SMP": 1341353375,
  "canteen-SMA": 1200459486,
  "classroom-SMP": 1486467845,
  "classroom-SMA": 844781246,
  "library-SMP": 3634112872,
  "library-SMA": 3328007303,
  "home-SMP": 2150502861,
  "home-SMA": 901212867,
  "market-SMP": 594884310,
  "market-SMA": 158999804,
  "mosque-SMP": 1702152825,
  "mosque-SMA": 1976057645,
  "hospital-SMP": 572157315,
  "hospital-SMA": 4083033988,
  "park-SMP": 1891227766,
  "park-SMA": 2613134493,
  "station-SMP": 2266267625,
  "station-SMA": 3879655817,
  "restaurant-SMP": 2121029982,
  "restaurant-SMA": 1694552831,
  "beach-SMP": 1345173746,
  "beach-SMA": 2659477691,
  "airport-SMP": 4263905647,
  "airport-SMA": 3744250416,
  "bus-terminal-SMP": 1124962636,
  "bus-terminal-SMA": 136012899,
  "pharmacy-SMP": 1156349025,
  "pharmacy-SMA": 1503555099,
  "clinic-SMP": 1828420461,
  "clinic-SMA": 3694293207,
  "playground-SMP": 3943896546,
  "playground-SMA": 167232595,
  "living-room-SMP": 3826540741,
  "living-room-SMA": 3544403616,
  "kitchen-SMP": 2205919721,
  "kitchen-SMA": 912937183,
  "supermarket-SMP": 1341223149,
  "supermarket-SMA": 97721597,
  "bedroom-SMP": 2411768186,
  "bedroom-SMA": 1705563447,
  "bathroom-SMP": 2353930344,
  "bathroom-SMA": 619404488,
  "dining-room-SMP": 3906456706,
  "dining-room-SMA": 2550995377,
  "study-room-SMP": 66633535,
  "study-room-SMA": 1156401049,
  "garage-SMP": 1338379300,
  "garage-SMA": 231608198,
  "garden-SMP": 379799732,
  "garden-SMA": 1358674028,
  "laundry-room-SMP": 2105906830,
  "laundry-room-SMA": 3541283358,
  "balcony-SMP": 1619173370,
  "balcony-SMA": 2108873553,
  "hallway-SMP": 4242827450,
  "hallway-SMA": 1271458152,
  "taxi-stand-SMP": 2561712220,
  "taxi-stand-SMA": 2921347767,
  "bus-stop-SMP": 2359153609,
  "bus-stop-SMA": 2733399663,
  "port-SMP": 1418784728,
  "port-SMA": 1091216314,
  "parking-SMP": 3045854338,
  "parking-SMA": 109534940,
  "fuel-station-SMP": 1379986964,
  "fuel-station-SMA": 740924825,
  "bridge-SMP": 3968089127,
  "bridge-SMA": 3107817972,
  "workshop-SMP": 1522146117,
  "workshop-SMA": 1662910994,
  "bicycle-station-SMP": 3184418264,
  "bicycle-station-SMA": 4287491346
}

function hash(value: string): number {
  let n = 2166136261
  for (let i = 0; i < value.length; i++) n = Math.imul(n ^ value.charCodeAt(i), 16777619)
  return n >>> 0
}
const norm = (text: string) => text.normalize('NFC').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N} ]/gu, '').trim().toLowerCase()
const clean = (s: string) => s.replace(/\s+/g, ' ').trim()
const sentences = (s: string) => s.split(/[.!?؟]+/).map(clean).filter(Boolean)
const words = (s: string) => s.match(/[\u0621-\u063A\u0641-\u0652\u0670\u0671]+/g) ?? []
const short = (s: string, n = 6) => { const a = s.split(/\s+/); return a.length > n ? a.slice(0, n).join(' ') + ' …' : s }
const distinct = (values: string[]) => [...new Map(values.filter(v => norm(v)).map(v => [norm(v), v])).values()]
function rotated<T>(items: T[], seed: string): T[] {
  if (!items.length) return []
  const offset = hash(seed) % items.length
  return [...items.slice(offset), ...items.slice(0, offset)]
}
function question(id: string, source: QuizQuestion['source'], prompt: string, correct: string, wrong: string[], explanation: string, audioText: string): QuizQuestion | undefined {
  const choices = distinct(wrong).filter(v => norm(v) !== norm(correct)).slice(0, 2)
  if (!correct.trim() || choices.length !== 2) return undefined
  const options = rotated([correct, ...choices], id)
  return { id, source, prompt, options, answerIndex: options.indexOf(correct), explanation, ...(source === 'istima' ? { audioText } : {}) }
}
const particleList: { word: string; meaning: string; wrong: string[] }[] = [
  {word:'فِي', meaning:'di / dalam (tempat atau waktu)', wrong:['menuju suatu tempat','bersama seseorang']},
  {word:'إِلَى', meaning:'ke / kepada', wrong:['dari suatu tempat','di dalam suatu tempat']},
  {word:'مِنْ', meaning:'dari / sebagian dari', wrong:['menuju suatu tempat','bersama seseorang']},
  {word:'عَلَى', meaning:'di atas / pada (makna dasar)', wrong:['di bawah','di antara']},
  {word:'مَعَ', meaning:'bersama', wrong:['tanpa','sebelum']},
  {word:'بَعْدَ', meaning:'sesudah', wrong:['sebelum','selama']},
  {word:'قَبْلَ', meaning:'sebelum', wrong:['sesudah','bersamaan dengan']},
  {word:'ثُمَّ', meaning:'kemudian (urutan)', wrong:['karena (sebab)','tetapi (pertentangan)']},
  {word:'عِنْدَ', meaning:'pada saat / di dekat', wrong:['tanpa','jauh dari']},
  {word:'أَثْنَاءَ', meaning:'selama / ketika berlangsung', wrong:['sebelum dimulai','sesudah berakhir']},
  {word:'حَتَّى', meaning:'hingga / sampai', wrong:['dari','sebagai lawan dari']},
  {word:'لِأَنَّ', meaning:'karena (sebab)', wrong:['tetapi (pertentangan)','kemudian (urutan)']},
  {word:'بَيْنَ', meaning:'di antara', wrong:['di atas','di belakang']},
  {word:'أَمَامَ', meaning:'di depan', wrong:['di belakang','di bawah']},
  {word:'تَحْتَ', meaning:'di bawah', wrong:['di atas','di depan']},
  {word:'فَوْقَ', meaning:'di atas', wrong:['di bawah','di antara']},
  {word:'بَيْنَمَا', meaning:'sementara (dua keadaan)', wrong:['karena (sebab)','sesudah itu (urutan)']},
  {word:'عِنْدَمَا', meaning:'ketika (waktu terjadinya)', wrong:['meskipun (pertentangan)','karena (sebab)']},
  {word:'لَكِنْ', meaning:'tetapi (pertentangan)', wrong:['karena (sebab)','kemudian (urutan)']},
  {word:'بَلْ', meaning:'melainkan (koreksi/penegasan)', wrong:['sebelum (waktu)','karena (sebab)']},
  {word:'بِجَانِبِ', meaning:'di samping', wrong:['di tengah','di belakang']},
]

type Kind = 'authored' | 'vocab' | 'cloze' | 'translation' | 'grammar' | 'order' | 'listen' | 'listenMeaning' | 'listenOrder' | 'context'
type Candidate = { kind: Kind; question: QuizQuestion; key: string }

export function buildQuestionBank(lesson: Lesson, grade: GradeLevel, allLessons: Lesson[]): DifficultyQuestionBank {
  const c = grade === 'SMP' ? lesson.smp : lesson.sma
  const base = `${lesson.id}-${grade}`
  const audio = c.reading
  const lines = sentences(c.reading)
  const wordLists = lines.map(words)
  const allWords = distinct(wordLists.flat())
  const candidates: Candidate[] = []
  const used = new Set<string>()
  const promptSet = new Set<string>()
  const add = (kind: Kind, key: string, source: QuizQuestion['source'], prompt: string, correct: string, wrong: string[], explanation: string) => {
    const q = question(`${base}-v2-${kind}-${candidates.length+1}`, source, prompt, correct, wrong, explanation, audio)
    if (q && !promptSet.has(prompt)) { candidates.push({kind, key, question:q}); promptSet.add(prompt) }
  }
  const authoredSet = fingerprints[base] === hash(c.reading) ? authored[base] : undefined
  const manual = (level: number, source: QuizQuestion['source']) => {
    const a = authoredSet?.[level]
    return a ? question(`${base}-v2-custom-${level}`, source, a[0], a[1], a.slice(2), `Jawaban yang tepat: ${a[1]}. ${level === 2 ? 'Kesimpulan atau penerapan ini sesuai dengan isi bacaan.' : 'Informasi ini terdapat dalam materi yang dipelajari.'}`, audio) : undefined
  }
  const vocabulary = c.vocabulary.filter(v => norm(v.arabic) && norm(v.meaning) && norm(v.meaning) !== norm(lesson.name) && norm(v.arabic) !== norm(lesson.arabicName))
  const vocabAll = allLessons.flatMap(l => (grade === 'SMP' ? l.smp : l.sma).vocabulary)
  vocabulary.forEach((v, i) => {
    const local = vocabulary.filter(w => w !== v && norm(w.meaning) !== norm(v.meaning))
    const rest = rotated(vocabAll.filter(w => norm(w.meaning) !== norm(v.meaning)), base + i)
    if (i % 2 === 0) add('vocab', `v-${i}`, 'qiraah', `Makna kosakata berikut adalah: ${v.arabic}`, v.meaning, [...local,...rest].map(w=>w.meaning), `${v.arabic} berarti ${v.meaning}.`)
    else add('vocab', `v-${i}`, 'qiraah', `Pilih ungkapan Arab untuk makna “${v.meaning}”.`, v.arabic, [...local,...rest].filter(w=>norm(w.meaning)!==norm(v.meaning)).map(w=>w.arabic), `Ungkapan yang tepat adalah ${v.arabic}.`)
  })
  const particleWords = new Set(particleList.map(p=>norm(p.word)))
  // Cloze mengambil kata asli, dengan pilihan dari bacaan yang sama.
  wordLists.forEach((tokens, si) => {
    const suitable = tokens.map((w, wi)=>({w,wi})).filter(({w,wi})=>wi>0 && wi<tokens.length-1 && norm(w).length>=4 && !particleWords.has(norm(w)))
    rotated(suitable, `${base}-${si}`).slice(0, 5).forEach(({w,wi})=>{
      const fragment = tokens.slice(Math.max(0,wi-3), Math.min(tokens.length,wi+4))
      const localIndex = wi-Math.max(0,wi-3)
      const wrong = rotated(allWords.filter(x=>norm(x).length>=3 && norm(x)!==norm(w) && !particleWords.has(norm(x))), `${base}-${si}-${wi}`)
      const matches = wrong.filter(x=>norm(x).startsWith('ال')===norm(w).startsWith('ال'))
      const masked = fragment.map((x,k)=>k===localIndex?'_____':x).join(' ')
      const alternatives=[...matches,...wrong].filter(option=>!norm(audio).includes(norm(fragment.map((x,k)=>k===localIndex?option:x).join(' '))))
      add('cloze', `word-${si}-${wi}`, 'qiraah', `Lengkapi kutipan sesuai teks: ${masked}`, w, alternatives, `Kutipan asli: ${fragment.join(' ')}.`)
    })
    // Pertanyaan tentang fungsi kata hubung/kata depan, dengan kutipan pendek.
    particleList.forEach(p=>{
      const wi=tokens.findIndex(w=>norm(w)===norm(p.word) && (norm(p.word)!=='من' || w.includes('مِ')))
      if(wi<0 || wi===tokens.length-1) return
      const frag=tokens.slice(Math.max(0,wi-1),Math.min(tokens.length,wi+4)).join(' ')
      add('grammar', `particle-${norm(p.word)}`, 'qiraah', `Dalam kutipan “${frag}”, apa fungsi/makna dasar ${tokens[wi]}?`, p.meaning,p.wrong,`${tokens[wi]} menyatakan ${p.meaning}.`)
    })
    // Untuk menyimak, bentuk pilihan berupa frasa yang tidak ditampilkan pada pertanyaan.
    if(tokens.length>=4){
      const start= Math.min(2,tokens.length-3)
      const frag=tokens.slice(start,start+3)
      const original=frag.join(' ')
      const replacements=rotated(allWords.filter(w=>norm(w).length>=3 && norm(w)!==norm(frag[2])),base+si)
      const wrong=replacements.map(w=>[frag[0],frag[1],w].join(' ')).filter(x=>!norm(audio).includes(norm(x)))
      add('listen',`listen-${si}`,'istima',`Dengarkan audio. Manakah potongan yang benar-benar terdengar pada kalimat ke-${si+1}?`,original,wrong,`Potongan yang terdapat dalam audio adalah ${original}.`)
      // Pertanyaan pengenalan konteks dengan kata jangkar dari kalimat sebenarnya.
      const anchor=tokens.slice(0,Math.min(3,tokens.length-2)).join(' ')
      const offset=Math.min(3,tokens.length-2)
      const continuation=tokens.slice(offset,offset+2).join(' ')
      const wrongNext=wordLists.filter((_,idx)=>idx!==si).map(ws=>ws.slice(Math.min(2,Math.max(0,ws.length-2)),Math.min(2,Math.max(0,ws.length-2))+2).join(' ')).filter(x=>x && !norm(x).includes(norm(continuation)))
      if(wordLists.filter(ws=>norm(ws.slice(0,offset).join(' '))===norm(anchor)).length===1) add('context',`continuation-${si}`,'qiraah',`Lanjutan yang sesuai dengan bacaan setelah “${anchor}” adalah ...`,continuation,wrongNext,`Kalimat asli: ${lines[si]}.`)
    }
  })
  // Terjemahan dipasangkan hanya pada paragraf pembuka dengan jumlah kalimat sama.
  // Paragraf yang tidak sepadan dilewati; tidak menebak pasangan kalimatnya.
  const arFirst=sentences(c.reading.split(/\n\s*\n/)[0] ?? '')
  const idFirst=sentences(c.translation.split(/\n\s*\n/)[0] ?? '')
  if(arFirst.length===idFirst.length && arFirst.length>=3){
    arFirst.forEach((ar,i)=>{
      if(i===0 && arFirst.length>=5) return
      const id=idFirst[i]
      const wrong=rotated(idFirst.filter((_,j)=>j!==i),base+`tr${i}`)
      add('translation',`translation-${i}`,'qiraah',`Makna kalimat berikut yang paling tepat adalah: ${ar}`,id,wrong,`Makna dalam materi: ${id}.`)
      add('listenMeaning',`translation-${i}`,'istima',`Dengarkan kalimat ke-${i+1} pada audio. Pilih maknanya sesuai materi.`,id,wrong,`Makna kalimat ke-${i+1}: ${id}.`)
    })
  }
  // Urutan penyajian informasi, bukan menebak latar tempat.
  if(lines.length>=3){
    const excerpts=lines.map(l=>short(l,6))
    // Pilih urutan di antara tiga potongan yang semuanya terdengar.
    for(let i=0;i<excerpts.length-2;i++){
      const trio=excerpts.slice(i,i+3)
      if(distinct(trio).length!==3 || trio.some(t=>excerpts.filter(v=>norm(v)===norm(t)).length!==1)) continue
      add('listen',`compare-${i}-first`,'istima',`Dengarkan audio. Di antara tiga potongan pilihan pada soal ini, manakah yang terdengar paling awal? (Bagian ${i+1}–${i+3})`,trio[0],trio.slice(1),`Potongan pertama adalah ${trio[0]}.`)
      add('listen',`compare-${i}-last`,'istima',`Dengarkan audio. Di antara tiga potongan pilihan pada soal ini, manakah yang terdengar paling akhir? (Bagian ${i+1}–${i+3})`,trio[2],trio.slice(0,2),`Potongan terakhir adalah ${trio[2]}.`)
    }
    for(let i=0;i<lines.length-1;i++){
      const a=excerpts[i],b=excerpts[i+1]
      if(norm(a)===norm(b) || excerpts.filter(v=>norm(v)===norm(a)).length!==1) continue
      const others=distinct(excerpts.filter((_,j)=>j!==i&&j!==i+1)).filter(s=>norm(s)!==norm(a)&&norm(s)!==norm(b))
      if(!others.length) continue
      const order=(x:string,y:string)=>`1) ${x} | 2) ${y}`
      add('order',`sequence-${i}`,'qiraah',`Pilih urutan dua awal kalimat yang muncul berturut-turut pada posisi ${i+1} dan ${i+2} dalam bacaan.`,order(a,b),[order(b,a),order(a,others[0])],`Urutannya adalah kalimat ${i+1}, lalu kalimat ${i+2}.`)
      add('listenOrder',`sequence-${i}`,'istima',`Pada audio, awal kalimat mana yang terdengar tepat setelah “${a}”?`,b,[a,...others],`Kalimat berikutnya dimulai dengan ${b}.`)
    }
  }
  const buildLevel=(index:number, layout:Kind[]):QuizQuestion[]=>{
    const result:QuizQuestion[]=[]
    const first=manual(index,index<2?'istima':'qiraah')
    if(first) result.push(first)
    if(index===2 && authoredSet && application[base]) {
      const a=application[base]
      const applied=question(`${base}-v2-application`, 'qiraah', a[0], a[1], a.slice(2), `Ungkapan yang tepat: ${a[1]}`,audio)
      if(applied) result.push(applied)
    }
    const take=(kind:Kind)=>{
      const available=rotated(candidates.filter(q=>q.kind===kind&&!used.has(q.key)),base+index+kind+result.length)
      const picked=available[0]
      if(picked){result.push(picked.question);used.add(picked.key);return true}
      return false
    }
    const listeningKinds: Kind[]=['listen','listenMeaning','listenOrder']
    layout.filter(k=>listeningKinds.includes(k)).forEach(k=>{if(result.length<10)take(k)})
    while(result.filter(q=>q.source==='istima').length<2 && result.length<10){if(!take('listenMeaning')&&!take('listenOrder')&&!take('listen'))break}
    layout.filter(k=>!listeningKinds.includes(k)).forEach(k=>{if(result.length<10)take(k)})
    const fallback:Kind[]=['grammar','translation','context','order','listenMeaning','listenOrder','listen','cloze','vocab']
    while(result.length<10){if(!fallback.some(take))break}
    return result
  }
  // Soal tidak dipakai ulang antarlevel. Level lanjut lebih banyak relasi dan urutan.
  const beginner=buildLevel(0,['listen','vocab','vocab','cloze','translation','grammar','listenMeaning','cloze','context'])
  const intermediate=buildLevel(1,['listenMeaning','listenOrder','grammar','grammar','translation','order','vocab','context','cloze'])
  const advanced=buildLevel(2,['listenOrder','listenMeaning','listen','grammar','grammar','order','context','translation','cloze'])
  return { beginner, intermediate, advanced }
}

export function attachQuestionBanks(lessons: Lesson[]): Lesson[] {
  return lessons.map(lesson=>({...lesson,questionBanks:{SMP:buildQuestionBank(lesson,'SMP',lessons),SMA:buildQuestionBank(lesson,'SMA',lessons)}}))
}
