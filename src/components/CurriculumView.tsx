import { BookOpen, ExternalLink, GraduationCap, ShieldAlert, Sparkles } from 'lucide-react'

const phases = [
  {
    id: 'D',
    label: 'MTs · Fase D',
    grades: 'Kelas VII, VIII, IX',
    description: 'Bahasa Arab MTs berada pada Fase D. Materi kota menjadi konteks latihan dan pengayaan untuk menerapkan kosakata serta ungkapan dalam situasi sehari-hari.',
    books: [
      { title: 'Kelas VIII', author: 'Ali Mursyid · Kemenag RI · 2025', isbn: '9786022934288', url: 'https://cms2025.kemenag.go.id/storage/files/Bahasa%20Arab%20Kelas%208.pdf', topics: ['Hobi (الهِوَايَةُ)', 'Olahraga (الرِّيَاضَةُ)', 'Profesi (الْمِهْنَةُ)', 'Kesehatan (الصِّحَّةُ)'], status: 'cross-check' },
      { title: 'Kelas IX', author: 'BTU Bahasa Arab MTs · Kemenag RI · 2025', isbn: 'PDF resmi Kemenag', url: 'https://cms2025.kemenag.go.id/storage/files/Bahasa%20Arab%20Kelas%209.pdf', topics: ['Tahun Hijriah Baru (السَّنَةُ الْهِجْرِيَّةُ الْجَدِيدَةُ)', 'Perayaan Maulid Rasul (الْحَفْلُ بِمَوْلِدِ الرَّسُولِ)', 'Nuzulul Qur’an dan dua hari raya (نُزُولُ الْقُرْآنِ وَالْعِيدَانِ)', 'Keindahan alam (جَمَالُ الطَّبِيعَةِ)', 'Pencipta alam semesta (خَالِقُ الْكَوْنِ)', 'Menjaga lingkungan (الْمُحَافَظَةُ عَلَى الْبِيئَةِ)'], status: 'verified' },
    ],
  },
  {
    id: 'E',
    label: 'MA · Fase E',
    grades: 'Kelas X',
    description: 'Fase E merupakan jenjang kelas X MA. Daftar unit di bawah dicocokkan dengan daftar isi BTU Bahasa Arab Kelas X Kemenag 2025.',
    books: [{ title: 'Kelas X', author: 'Moh. Nasrudin · Kemenag RI · 2025', isbn: '9786022933588', url: 'https://cms2025.kemenag.go.id/storage/files/Bahasa%20Arab%20Kelas%2010.pdf', topics: ['Perkenalan (التَّعَارُفُ)', 'Keluarga (الأُسْرَةُ)', 'Sekolah (الْمَدْرَسَةُ)', 'Hobi (الْهِوَايَةُ)', 'Profesi (الْمِهْنَةُ)', 'Kehidupan sehari-hari (الْحَيَاةُ الْيَوْمِيَّةُ)'], status: 'verified' }],
  },
  {
    id: 'F',
    label: 'MA · Fase F',
    grades: 'Kelas XI, XII',
    description: 'Fase F mencakup kelas XI dan XII MA. Kelas XII telah dicocokkan dengan daftar isi BTU resmi; daftar isi buku Bahasa Arab Kelas XI masih perlu diperiksa.',
    books: [
      { title: 'Kelas XI', author: 'Muslihah Faiqotul Himmah · Kemenag RI · 2025', isbn: '9786022933595', url: 'https://cms2025.kemenag.go.id/storage/files/Bahasa%20Arab%20Kelas%2011.pdf', topics: ['Tema dan urutan unit menunggu audit daftar isi PDF resmi.'], status: 'pending' },
      { title: 'Kelas XII', author: 'Muchlisin Soleh · Kemenag RI · 2025', isbn: '9786022933601', url: 'https://cms2025.kemenag.go.id/storage/files/Bahasa%20Arab%20Kelas%2012.pdf', topics: ['Teknologi informasi dan komunikasi (تكنولوجيا الإعلام والاتصال)', 'Tokoh-tokoh Islam (عظماء الإسلام)', 'Studi di perguruan tinggi (الدراسة في الجامعة)'], status: 'verified' },
    ],
  },
]

export default function CurriculumView() {
  return (
    <section className="curriculum-page">
      <div className="curriculum-hero">
        <div><span className="section-tag">CURRICULUM ATLAS · BTU 2025</span><h1>Peta kurikulum Bahasa Arab</h1><p>Rujukan jenjang dan tema buku Kemenag dipisahkan dari materi pengayaan kota. Tema yang belum diverifikasi tidak dikunci sebagai bab resmi.</p></div>
        <div className="curriculum-hero-icon"><GraduationCap size={34}/><span>مَرَاحِلُ التَّعَلُّمِ</span></div>
      </div>
      <div className="curriculum-note"><ShieldAlert size={18}/><span>Rujukan utama mengikuti Buku Teks Utama Kemenag 2025 dan KMA Nomor 1503 Tahun 2025. Beberapa daftar isi masih perlu diperiksa langsung pada PDF resmi sebelum urutan bab dikunci.</span></div>
      <div className="curriculum-phase-grid">
        {phases.map((phase) => <article className="curriculum-phase-card" key={phase.id}>
          <div className="curriculum-phase-top"><span>FASE {phase.id}</span><small>{phase.grades}</small></div>
          <h2>{phase.label}</h2><p>{phase.description}</p>
          <div className="curriculum-book-list">{phase.books.map((book) => <section className="curriculum-book" key={book.title}>
            <div className="curriculum-book-heading"><div><strong>{book.title}</strong><small>{book.author}</small></div><span className={`curriculum-status ${book.status}`}>{book.status === 'pending' ? 'Audit PDF pending' : book.status === 'verified' ? 'PDF resmi cocok' : 'Cross-check'}</span></div>
            <small className="curriculum-isbn">ISBN: {book.isbn}</small>
            <ul>{book.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
            <a href={book.url} target="_blank" rel="noreferrer">Buka PDF Kemenag <ExternalLink size={13}/></a>
          </section>)}</div>
        </article>)}
      </div>
      <div className="curriculum-enrichment"><span><Sparkles size={18}/></span><div><strong>Materi kota = pengayaan kontekstual</strong><p>Rumah, pasar, rumah sakit, sekolah, transportasi, dan rekreasi tetap tersedia sebagai tempat latihan komunikasi. Kosakata dan dialognya memperkaya penerapan tema kurikulum, tetapi tidak diberi label sebagai bab resmi BTU kecuali sudah dicocokkan dengan buku.</p></div></div>
      <div className="curriculum-source"><BookOpen size={16}/><span>Portal resmi:</span><a href="https://kemenag.go.id/informasi/buku-teks-utama-btu-mata-pelajaran-pai-dan-bahasa-arab-pada-mi-mts-dan-ma" target="_blank" rel="noreferrer">Buku Teks Utama PAI dan Bahasa Arab — Kementerian Agama RI <ExternalLink size={13}/></a></div>
    </section>
  )
}
