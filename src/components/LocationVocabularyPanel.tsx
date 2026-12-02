import { useEffect, useMemo, useState } from 'react'
import { AudioLines, Check, Volume2, VolumeX } from 'lucide-react'
import { getLocationLearningPath, getSubtopicVocabulary } from '../data/locationLearningPaths'
import type { VocabularyItem } from '../types'
import { browserSpeechAvailable, makeArabicUtterance } from '../lib/browserSpeech'

interface Props {
  lessonId: string
  coreVocabulary: VocabularyItem[]
}

export default function LocationVocabularyPanel({ lessonId, coreVocabulary }: Props) {
  const path = useMemo(() => getLocationLearningPath(lessonId), [lessonId])
  const [activeTopicId, setActiveTopicId] = useState(path.subtopics[0]?.id ?? '')
  const [speakingId, setSpeakingId] = useState<string | null>(null)
  const [audioNotice, setAudioNotice] = useState('')
  useEffect(() => () => { if (browserSpeechAvailable()) window.speechSynthesis.cancel() }, [])
  const activeTopic = path.subtopics.find((topic) => topic.id === activeTopicId) ?? path.subtopics[0]
  const topicWords = useMemo(() => activeTopic ? getSubtopicVocabulary(activeTopic) : [], [activeTopic])
  const speak = (id: string, text: string) => {
    if (!browserSpeechAvailable()) {
      setAudioNotice('Fitur suara tidak tersedia di browser ini. Coba Chrome atau Microsoft Edge terbaru.')
      return
    }
    if (speakingId === id) {
      window.speechSynthesis.cancel()
      setSpeakingId(null)
      setAudioNotice('')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = makeArabicUtterance(text, window.speechSynthesis.getVoices(), 0.82, 1)
    utterance.onstart = () => { setSpeakingId(id); setAudioNotice('Sedang membacakan kosakata dalam Bahasa Arab.') }
    utterance.onend = () => setSpeakingId(null)
    utterance.onerror = () => {
      setSpeakingId(null)
      setAudioNotice('Suara Arab belum tersedia pada perangkat ini. Aktifkan Arabic speech voice pada pengaturan bahasa perangkat.')
    }
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="location-vocabulary-panel">
      <div className="location-learning-overview">
        <div className="location-learning-orb"><AudioLines size={21}/></div>
        <div><span className="section-eyebrow">VOCABULARY JOURNEY · BELAJAR BERTEMA</span><p>{path.overview}</p></div>
      </div>

      <div className="location-topic-heading"><div><span className="section-eyebrow">PETA SUBTEMA</span><h4>Pilih bagian yang ingin kamu pelajari</h4></div><span>{path.subtopics.length} subtema</span></div>
      <div className="location-topic-grid">
        {path.subtopics.map((topic, index) => (
          <button className={`location-topic-card ${activeTopicId === topic.id ? 'active' : ''}`} type="button" key={topic.id} onClick={() => setActiveTopicId(topic.id)}>
            <span className="location-topic-number">{String(index + 1).padStart(2, '0')}</span>
            <strong>{topic.title}</strong>
            <span className="location-topic-arabic" dir="rtl" lang="ar">{topic.arabicTitle}</span>
            <small>{topic.description}</small>
            {activeTopicId === topic.id && <span className="location-topic-selected"><Check size={12}/> Dipilih</span>}
          </button>
        ))}
      </div>

      {activeTopic && <section className="location-topic-vocabulary">
        <div className="location-topic-vocabulary-heading"><div><span className="section-eyebrow">{activeTopic.title.toUpperCase()}</span><h4 dir="rtl" lang="ar">{activeTopic.arabicTitle}</h4></div><span>{topicWords.length} kosakata kamus</span></div>
        {topicWords.length ? <div className="location-vocab-grid">
          {topicWords.map((word) => <article className="location-vocab-card" key={word.id}>
            <div className="location-vocab-top"><span>{word.kind === 'isim' ? 'ISIM' : "FI'IL"}</span><span>{word.source === 'Kamus' ? `Hlm. ${word.page}` : 'Pengayaan'}</span></div>
            <strong dir="rtl" lang="ar">{word.kind === 'fiil' ? word.madhi || word.arabic : word.arabic}</strong>
            <span>{word.meaning}</span>
            {word.vocalizationStatus === 'needs_teacher_review' && <small className="location-verb-review">Harakat perlu verifikasi</small>}
            <button className={`location-vocab-speak ${speakingId === word.id ? 'speaking' : ''}`} type="button" onClick={() => speak(word.id, word.kind === 'fiil' ? word.madhi || word.arabic : word.arabic)} aria-label={`Dengarkan ${word.meaning}`}>{speakingId === word.id ? <VolumeX size={15}/> : <Volume2 size={15}/>} {speakingId === word.id ? 'Berhenti' : 'Dengarkan'}</button>
          </article>)}
        </div> : <div className="location-vocab-empty">Kosakata khusus subtema ini belum tersedia di kamus. Gunakan mufradat inti dari bacaan di bawah.</div>}
      </section>}

      <section className="location-core-vocabulary">
        <div className="location-topic-vocabulary-heading"><div><span className="section-eyebrow">CORE WORDS</span><h4>Kosakata inti bacaan</h4></div><span>{coreVocabulary.length} kata</span></div>
        <div className="vocabulary-grid">
          {coreVocabulary.map((item) => <article className="vocabulary-card" key={item.arabic}>
            <span className="vocab-meaning">{item.meaning}</span>
            <strong className="vocab-arabic" dir="rtl" lang="ar">{item.arabic}</strong>
            <span className="vocab-latin">{item.latin}</span>
            <button className="core-vocab-speak" type="button" onClick={() => speak(`core-${item.arabic}`, item.arabic)} aria-label={`Dengarkan ${item.meaning}`}><Volume2 size={14}/></button>
          </article>)}
        </div>
      </section>
      {audioNotice && <p className="mufradat-audio-message" role="status">{audioNotice}</p>}
      <p className="location-vocab-footnote">Audio kartu menggunakan suara Arab yang tersedia di browser. Kualitas dan pilihan suara bergantung pada perangkat yang digunakan.</p>
    </div>
  )
}
