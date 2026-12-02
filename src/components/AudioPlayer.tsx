import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Headphones, Pause, Play, Repeat2, Volume2 } from 'lucide-react'
import {
  browserSpeechAvailable,
  cancelArabicSpeech,
  findArabicVoice,
  getAvailableSpeechVoices,
  pauseArabicSpeech,
  resumeArabicSpeech,
  speakArabicText,
} from '../lib/browserSpeech'

interface AudioPlayerProps {
  text: string
  compact?: boolean
}

function describeSpeechError(error: string): string {
  if (error === 'not-allowed') return 'Browser memblokir suara. Tekan tombol putar langsung pada halaman website.'
  if (error === 'language-unavailable' || error === 'voice-unavailable') return 'Suara Bahasa Arab belum tersedia pada perangkat ini. Perangkat perlu menyediakan Arabic text-to-speech.'
  if (error === 'audio-busy' || error === 'interrupted') return 'Pemutaran suara terhenti. Tekan tombol putar kembali.'
  if (error === 'empty-text') return 'Teks audio untuk materi ini belum tersedia.'
  return 'Browser gagal memutar suara. Periksa volume perangkat dan ketersediaan suara Bahasa Arab.'
}

export default function AudioPlayer({ text, compact = false }: AudioPlayerProps) {
  const [speed, setSpeed] = useState<'slow' | 'normal'>('slow')
  const [isPlaying, setIsPlaying] = useState(false)
  const [message, setMessage] = useState('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [volume, setVolume] = useState(0.85)
  const owner = useRef<object>({}).current
  const supported = browserSpeechAvailable()

  useEffect(() => {
    if (!supported) return

    const refreshVoices = () => setVoices(getAvailableSpeechVoices())
    refreshVoices()
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices)
    const retryOne = window.setTimeout(refreshVoices, 350)
    const retryTwo = window.setTimeout(refreshVoices, 1400)

    return () => {
      window.clearTimeout(retryOne)
      window.clearTimeout(retryTwo)
      window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices)
      cancelArabicSpeech(owner)
    }
  }, [owner, supported])

  useEffect(() => {
    cancelArabicSpeech(owner)
    setIsPlaying(false)
    setMessage('')
  }, [owner, text])

  const arabicVoice = useMemo(() => findArabicVoice(voices), [voices])
  const canPlay = supported && Boolean(text.trim())
  const sourceLabel = arabicVoice
    ? `Suara Arab perangkat · ${arabicVoice.name}`
    : 'Suara Arab otomatis dari browser'

  const speak = () => {
    const result = speakArabicText(text, owner, {
      rate: speed === 'slow' ? 0.78 : 1,
      volume,
      onStart: (voice) => {
        setIsPlaying(true)
        setMessage(voice ? '' : 'Belum ditemukan suara Arab khusus. Browser sedang mencoba suara sistem dengan pengaturan bahasa Arab.')
      },
      onEnd: () => setIsPlaying(false),
      onError: (error) => {
        setIsPlaying(false)
        setMessage(describeSpeechError(error))
      },
    })

    if (!result.supported) {
      setMessage('Browser ini belum mendukung pembacaan suara. Gunakan Chrome atau Microsoft Edge terbaru.')
    } else if (!text.trim()) {
      setMessage('Teks audio untuk materi ini belum tersedia.')
    }
  }

  const togglePlayback = () => {
    if (!supported) {
      setMessage('Browser ini belum mendukung pembacaan suara. Gunakan Chrome atau Microsoft Edge terbaru.')
      return
    }

    if (isPlaying && pauseArabicSpeech(owner)) {
      setIsPlaying(false)
      return
    }

    if (!isPlaying && resumeArabicSpeech(owner)) {
      setIsPlaying(true)
      return
    }

    speak()
  }

  const replay = () => {
    cancelArabicSpeech(owner)
    setIsPlaying(false)
    speak()
  }

  return (
    <div className={`audio-player ${compact ? 'audio-player-compact' : ''}`}>
      <div className={`audio-icon ${isPlaying ? 'speaking' : ''}`}><Headphones size={compact ? 18 : 22}/></div>
      <div className="audio-copy">
        <strong>{compact ? 'Dengarkan audio soal' : 'Audio Bahasa Arab'}</strong>
        <span>{sourceLabel}</span>
      </div>
      <button className="audio-play" onClick={togglePlayback} type="button" aria-label={isPlaying ? 'Jeda audio' : 'Putar audio'} disabled={!canPlay}>
        {isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
      </button>
      <div className="audio-speed-control" aria-label="Kecepatan audio">
        <button className={speed === 'slow' ? 'active' : ''} onClick={() => setSpeed('slow')} type="button">0,78×</button>
        <button className={speed === 'normal' ? 'active' : ''} onClick={() => setSpeed('normal')} type="button">1×</button>
      </div>
      <button className="audio-replay" onClick={replay} type="button" aria-label="Ulangi audio" disabled={!canPlay}><Repeat2 size={16}/></button>
      <Volume2 className="audio-volume" size={16}/>
      <input className="audio-volume-range" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Atur volume" />
      {message && <p className="audio-message" role="status"><AlertCircle size={14}/>{message}</p>}
      {!message && canPlay && <p className="audio-hint"><CheckCircle2 size={13}/> Audio dibacakan oleh suara Bahasa Arab yang tersedia pada browser/perangkat.</p>}
      {!canPlay && !message && <p className="audio-message" role="status"><AlertCircle size={14}/> Fitur suara belum didukung browser ini.</p>}
    </div>
  )
}
