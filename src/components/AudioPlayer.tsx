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
  audioUrl?: string
}

function describeSpeechError(error: string): string {
  if (error === 'not-allowed') return 'Browser memblokir suara. Tekan tombol putar langsung pada halaman website.'
  if (error === 'language-unavailable' || error === 'voice-unavailable') return 'Suara Bahasa Arab belum tersedia pada perangkat ini.'
  if (error === 'audio-busy' || error === 'interrupted') return 'Pemutaran suara terhenti. Tekan tombol putar kembali.'
  if (error === 'empty-text') return 'Teks audio untuk materi ini belum tersedia.'
  return 'Browser gagal memutar suara. Periksa volume perangkat dan ketersediaan suara Bahasa Arab.'
}

export default function AudioPlayer({ text, compact = false, audioUrl }: AudioPlayerProps) {
  const [speed, setSpeed] = useState<'slow' | 'normal'>('slow')
  const [isPlaying, setIsPlaying] = useState(false)
  const [message, setMessage] = useState('')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [volume, setVolume] = useState(0.85)
  const [mp3Failed, setMp3Failed] = useState(false)
  const owner = useRef<object>({}).current
  const audioRef = useRef<HTMLAudioElement>(null)
  const supported = browserSpeechAvailable()
  const usesMp3 = Boolean(audioUrl) && !mp3Failed

  useEffect(() => {
    if (!supported || usesMp3) return
    const refresh = () => setVoices(getAvailableSpeechVoices())
    refresh()
    window.speechSynthesis.addEventListener('voiceschanged', refresh)
    const a = window.setTimeout(refresh, 350)
    const b = window.setTimeout(refresh, 1400)
    return () => {
      window.clearTimeout(a)
      window.clearTimeout(b)
      window.speechSynthesis.removeEventListener('voiceschanged', refresh)
      cancelArabicSpeech(owner)
    }
  }, [owner, supported, usesMp3])

  useEffect(() => {
    cancelArabicSpeech(owner)
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
    setIsPlaying(false)
    setMessage('')
    setMp3Failed(false)
    return () => audio?.pause()
  }, [owner, text, audioUrl])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      audioRef.current.playbackRate = speed === 'slow' ? 0.78 : 1
    }
  }, [volume, speed])

  const voice = useMemo(() => findArabicVoice(voices), [voices])
  const canPlay = Boolean(text.trim()) && (usesMp3 || supported)
  const sourceLabel = usesMp3
    ? 'Audio MP3 Bahasa Arab'
    : voice
      ? `Suara Arab perangkat · ${voice.name}`
      : 'Suara Arab otomatis dari browser'

  const speak = () => {
    const result = speakArabicText(text, owner, {
      rate: speed === 'slow' ? 0.78 : 1,
      volume,
      onStart: (selected) => {
        setIsPlaying(true)
        setMessage(selected ? '' : 'Browser sedang mencoba suara sistem dengan pengaturan bahasa Arab.')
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

  const playMp3 = (restart = false) => {
    const audio = audioRef.current
    if (!audio || !audioUrl) return
    if (restart) {
      audio.pause()
      audio.currentTime = 0
    }
    audio.volume = volume
    audio.playbackRate = speed === 'slow' ? 0.78 : 1
    setMessage('')
    const request = audio.play()
    if (request) {
      void request.catch(() => {
        setIsPlaying(false)
        setMp3Failed(true)
        setMessage('MP3 tidak dapat dimuat. Website akan mencoba suara browser sebagai cadangan.')
      })
    }
  }

  const togglePlayback = () => {
    if (!canPlay) {
      setMessage('Audio untuk materi ini belum tersedia.')
      return
    }
    if (usesMp3) {
      const audio = audioRef.current
      if (!audio) return
      if (!audio.paused) {
        audio.pause()
        setIsPlaying(false)
      } else {
        playMp3()
      }
      return
    }
    if (!supported) {
      setMessage('Browser ini belum mendukung pembacaan suara.')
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
    if (usesMp3) {
      playMp3(true)
      return
    }
    cancelArabicSpeech(owner)
    setIsPlaying(false)
    speak()
  }

  return (
    <div className={`audio-player ${compact ? 'audio-player-compact' : ''}`}>
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="none"
          onPlay={() => { setIsPlaying(true); setMessage('') }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onError={() => {
            setIsPlaying(false)
            setMp3Failed(true)
            setMessage('File MP3 belum ditemukan. Website akan mencoba suara browser sebagai cadangan.')
          }}
        />
      )}
      <div className={`audio-icon ${isPlaying ? 'speaking' : ''}`}><Headphones size={compact ? 18 : 22}/></div>
      <div className="audio-copy">
        <strong>{compact ? 'Dengarkan audio soal' : 'Audio Bahasa Arab'}</strong>
        <span>{sourceLabel}</span>
      </div>
      <button className="audio-play" onClick={togglePlayback} type="button" aria-label={isPlaying ? 'Jeda audio' : 'Putar audio'} disabled={!canPlay}>
        {isPlaying ? <Pause size={19} fill="currentColor"/> : <Play size={19} fill="currentColor"/>}
      </button>
      <div className="audio-speed-control" aria-label="Kecepatan audio">
        <button className={speed === 'slow' ? 'active' : ''} onClick={() => setSpeed('slow')} type="button">0,78×</button>
        <button className={speed === 'normal' ? 'active' : ''} onClick={() => setSpeed('normal')} type="button">1×</button>
      </div>
      <button className="audio-replay" onClick={replay} type="button" aria-label="Ulangi audio" disabled={!canPlay}><Repeat2 size={16}/></button>
      <Volume2 className="audio-volume" size={16}/>
      <input className="audio-volume-range" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Atur volume"/>
      {message && <p className="audio-message" role="status"><AlertCircle size={14}/>{message}</p>}
      {!message && canPlay && <p className="audio-hint"><CheckCircle2 size={13}/>{usesMp3 ? 'Menggunakan rekaman MP3 Bahasa Arab.' : 'Menggunakan suara Bahasa Arab dari browser/perangkat.'}</p>}
      {!canPlay && !message && <p className="audio-message" role="status"><AlertCircle size={14}/>Fitur suara belum didukung browser ini.</p>}
    </div>
  )
}