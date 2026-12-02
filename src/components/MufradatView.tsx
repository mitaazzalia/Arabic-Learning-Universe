import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, Search, X, ChevronDown, Volume2, VolumeX } from 'lucide-react'
import { allMufradat } from '../data/locationMufradat'
import { browserSpeechAvailable, cancelArabicSpeech, speakArabicText } from '../lib/browserSpeech'

type KindFilter = 'all' | 'isim' | 'fiil'

const normalizeSearch = (value: string) => value.toLocaleLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640\u0300-\u036F]/g, '').normalize('NFC')

export default function MufradatView() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')
  const [kind, setKind] = useState<KindFilter>('all')
  const [visibleCount, setVisibleCount] = useState(48)
  const [speakingId, setSpeakingId] = useState<string | null>(null)
  const [audioMessage, setAudioMessage] = useState('')
  const speechOwner = useRef<object>({}).current

  useEffect(() => () => cancelArabicSpeech(speechOwner), [speechOwner])

  const speakArabic = (id: string, text: string) => {
    if (!browserSpeechAvailable()) {
      setAudioMessage('Fitur suara tidak tersedia di browser ini. Coba Chrome atau Microsoft Edge terbaru.')
      return
    }
    if (speakingId === id) {
      cancelArabicSpeech(speechOwner)
      setSpeakingId(null)
      setAudioMessage('')
      return
    }

    setSpeakingId(id)
    setAudioMessage('Menyiapkan suara Bahasa Arab...')
    speakArabicText(text, speechOwner, {
      rate: 0.82,
      volume: 1,
      onStart: (voice) => {
        setSpeakingId(id)
        setAudioMessage(voice
          ? 'Sedang membacakan kosakata dalam Bahasa Arab.'
          : 'Suara Arab khusus belum ditemukan. Browser sedang mencoba suara sistem dengan pengaturan bahasa Arab.')
      },
      onEnd: () => setSpeakingId(null),
      onError: (error) => {
        setSpeakingId(null)
        setAudioMessage(error === 'not-allowed'
          ? 'Browser memblokir suara. Tekan tombol speaker langsung pada halaman website.'
          : 'Suara Bahasa Arab gagal diputar. Periksa volume dan ketersediaan Arabic text-to-speech pada perangkat.')
      },
    })
  }

  const categories = useMemo(() => ['Semua', ...Array.from(new Set(allMufradat.map((item) => item.category)))], [])
  const filtered = useMemo(() => {
    const term = normalizeSearch(query.trim())
    return allMufradat.filter((item) => {
      const categoryMatch = category === 'Semua' || item.category === category
      const kindMatch = kind === 'all' || item.kind === kind
      const searchText = normalizeSearch([item.arabic, item.meaning, item.english, item.madhi, item.mudhari, item.amr].filter(Boolean).join(' '))
      return categoryMatch && kindMatch && (!term || searchText.includes(term))
    })
  }, [category, kind, query])

  const shown = filtered.slice(0, visibleCount)
  const nounCount = allMufradat.filter((item) => item.kind === 'isim' && item.source === 'Kamus').length
  const verbCount = allMufradat.filter((item) => item.kind === 'fiil' && item.source === 'Kamus').length
  const enrichmentCount = allMufradat.filter((item) => item.source === 'Pengayaan lokasi').length

  const chooseCategory = (value: string) => {
    setCategory(value)
    setVisibleCount(48)
  }

  const chooseKind = (value: KindFilter) => {
    setKind(value)
    setVisibleCount(48)
  }

  return (
    <section className="mufradat-page">
      <div className="mufradat-hero">
        <div>
          <span className="section-tag">PUSAT KOSAKATA</span>
          <h1>Kamus Mufradat</h1>
          <p>Jelajahi kosakata berdasarkan tema. Cari kata Arab, arti Indonesia, atau bentuk kata kerja yang ingin dipelajari.</p>
        </div>
        <div className="mufradat-hero-icon"><BookOpen size={34}/><span>مُفْرَدَاتٌ</span></div>
      </div>

      <div className="mufradat-stats">
        <article><strong>{allMufradat.length.toLocaleString('id-ID')}</strong><span>Total kosakata</span></article>
        <article><strong>{nounCount.toLocaleString('id-ID')}</strong><span>Isim dari kamus</span></article>
        <article><strong>{verbCount.toLocaleString('id-ID')}</strong><span>Fi'il dari kamus</span></article>
        <article><strong>{enrichmentCount.toLocaleString('id-ID')}</strong><span>Pengayaan lokasi</span></article>
      </div>

      <div className="mufradat-controls">
        <label className="mufradat-search"><Search size={18}/><input value={query} onChange={(event) => { setQuery(event.target.value); setVisibleCount(48) }} placeholder="Cari kata Arab atau arti Indonesia..."/><button type="button" onClick={() => { setQuery(''); setVisibleCount(48) }} aria-label="Hapus pencarian" disabled={!query}><X size={16}/></button></label>
        <div className="mufradat-kind-filter" aria-label="Filter jenis kata">
          <button type="button" className={kind === 'all' ? 'selected' : ''} onClick={() => chooseKind('all')}>Semua</button>
          <button type="button" className={kind === 'isim' ? 'selected' : ''} onClick={() => chooseKind('isim')}>Isim</button>
          <button type="button" className={kind === 'fiil' ? 'selected' : ''} onClick={() => chooseKind('fiil')}>Fi'il</button>
        </div>
      </div>

      <div className="mufradat-category-label"><strong>Kelompok kosakata</strong><span>{filtered.length.toLocaleString('id-ID')} hasil ditemukan</span></div>
      <div className="mufradat-category-list">
        {categories.map((item) => {
          const count = item === 'Semua' ? allMufradat.length : allMufradat.filter((entry) => entry.category === item).length
          return <button type="button" key={item} className={category === item ? 'selected' : ''} onClick={() => chooseCategory(item)}>{item}<small>{count}</small></button>
        })}
      </div>

      {shown.length ? <div className="mufradat-grid">
        {shown.map((item) => (
          <article className={`mufradat-card ${item.kind === 'fiil' ? 'verb-card' : ''}`} key={item.id}>
            <div className="mufradat-card-top"><span className={`mufradat-kind ${item.kind}`}>{item.kind === 'isim' ? 'ISIM' : "FI'IL"}</span><span className="mufradat-source">{item.source === 'Kamus' ? `Hlm. ${item.page}` : 'Pengayaan'}</span></div>
            {item.kind === 'fiil' ? <>
              <div className="mufradat-arabic-row"><div className="mufradat-arabic verb-main" dir="rtl" lang="ar">{item.madhi || item.arabic}</div><button className={`mufradat-speak ${speakingId === item.id ? 'speaking' : ''}`} type="button" onClick={() => speakArabic(item.id, item.madhi || item.arabic)} aria-label="Dengarkan kata kerja">{speakingId === item.id ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button></div>
              <div className="mufradat-meaning">{item.meaning}</div>
              {item.vocalizationStatus === 'needs_teacher_review' && <span className="verb-vocalization-review">Harakat bentuk fi'il perlu verifikasi guru</span>}
              <div className="verb-forms" dir="rtl" lang="ar">
                <span><small>مَاضٍ</small><strong>{item.madhi || '—'}</strong><button type="button" onClick={() => speakArabic(`${item.id}-madhi`, item.madhi || item.arabic)} aria-label="Dengarkan fi'il madhi"><Volume2 size={13}/></button></span>
                <span><small>مُضَارِعٌ</small><strong>{item.mudhari || '—'}</strong><button type="button" onClick={() => speakArabic(`${item.id}-mudhari`, item.mudhari || '')} aria-label="Dengarkan fi'il mudhari"><Volume2 size={13}/></button></span>
                <span><small>أَمْرٌ</small><strong>{item.amr || '—'}</strong><button type="button" onClick={() => speakArabic(`${item.id}-amr`, item.amr || '')} aria-label="Dengarkan fi'il amr"><Volume2 size={13}/></button></span>
              </div>
            </> : <>
              <div className="mufradat-arabic-row"><div className="mufradat-arabic" dir="rtl" lang="ar">{item.arabic}</div><button className={`mufradat-speak ${speakingId === item.id ? 'speaking' : ''}`} type="button" onClick={() => speakArabic(item.id, item.arabic)} aria-label="Dengarkan kosakata">{speakingId === item.id ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button></div>
              <div className="mufradat-meaning">{item.meaning}</div>
            </>}
            <div className="mufradat-card-category">{item.category}</div>
          </article>
        ))}
      </div> : <div className="mufradat-empty"><Search size={26}/><strong>Kosakata tidak ditemukan</strong><p>Coba kata kunci atau kelompok tema yang berbeda.</p></div>}

      {audioMessage && <p className="mufradat-audio-message" role="status">{audioMessage}</p>}
      {filtered.length > shown.length && <button className="mufradat-load-more" type="button" onClick={() => setVisibleCount((count) => count + 48)}>Tampilkan {Math.min(48, filtered.length - shown.length)} kosakata berikutnya <ChevronDown size={17}/></button>}
      <p className="mufradat-source-note">Sumber utama: <strong>Kamus Bahasa Arab untuk Pemula</strong>, halaman 5–46 (570 entri sumber). Sebanyak 147 entri tambahan bertema rumah, pasar, kesehatan, pendidikan, transportasi, dan rekreasi ditandai sebagai pengayaan lokasi. Audio kartu dan narasi memakai suara Arab otomatis dari browser; website tidak memerlukan file MP3. Ketersediaan suara mengikuti perangkat. Bentuk fi'il yang belum memiliki harakat lengkap ditandai untuk verifikasi pengajar sebelum dipakai sebagai acuan pelafalan.</p>
    </section>
  )
}
