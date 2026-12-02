/**
 * Shared browser-native Arabic speech controller.
 *
 * This project does not bundle MP3 recordings. Playback uses the Arabic voices
 * exposed by the learner's browser/operating system. A single shared controller
 * prevents two mounted audio players from speaking over one another.
 */

export type ArabicSpeechOwner = object

export interface ArabicSpeechOptions {
  rate?: number
  volume?: number
  onStart?: (voice: SpeechSynthesisVoice | null) => void
  onEnd?: () => void
  onError?: (error: string) => void
}

export interface ArabicSpeechStartResult {
  supported: boolean
  voice: SpeechSynthesisVoice | null
}

let activeOwner: ArabicSpeechOwner | null = null
let activeUtterance: SpeechSynthesisUtterance | null = null
let requestSequence = 0

function normalizeLanguage(language: string): string {
  return language.toLowerCase().replace(/_/g, '-')
}

export function browserSpeechAvailable(): boolean {
  return typeof window !== 'undefined'
    && typeof window.speechSynthesis !== 'undefined'
    && typeof SpeechSynthesisUtterance !== 'undefined'
}

export function getAvailableSpeechVoices(): SpeechSynthesisVoice[] {
  if (!browserSpeechAvailable()) return []
  return window.speechSynthesis.getVoices()
}

export function findArabicVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const arabicVoices = voices.filter((voice) => normalizeLanguage(voice.lang).startsWith('ar-') || normalizeLanguage(voice.lang) === 'ar')
  return arabicVoices.find((voice) => normalizeLanguage(voice.lang) === 'ar-sa')
    ?? arabicVoices.find((voice) => normalizeLanguage(voice.lang) === 'ar-eg')
    ?? arabicVoices.find((voice) => /arabic|العربية/i.test(voice.name))
    ?? arabicVoices[0]
    ?? null
}

function cleanSpeechText(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

export function speakArabicText(
  text: string,
  owner: ArabicSpeechOwner,
  options: ArabicSpeechOptions = {},
): ArabicSpeechStartResult {
  if (!browserSpeechAvailable()) return { supported: false, voice: null }

  const speechText = cleanSpeechText(text)
  if (!speechText) {
    options.onError?.('empty-text')
    return { supported: true, voice: null }
  }

  const synth = window.speechSynthesis
  const voice = findArabicVoice(synth.getVoices())
  const requestId = ++requestSequence

  // SpeechSynthesis is global to the page. Always replace the previous request.
  synth.cancel()
  activeOwner = owner

  const utterance = new SpeechSynthesisUtterance(speechText)
  utterance.lang = voice?.lang.replace(/_/g, '-') || 'ar-SA'
  if (voice) utterance.voice = voice
  utterance.rate = options.rate ?? 0.82
  utterance.pitch = 1
  utterance.volume = Math.max(0, Math.min(1, options.volume ?? 1))

  utterance.onstart = () => {
    if (requestId !== requestSequence) return
    options.onStart?.(voice)
  }

  utterance.onend = () => {
    if (requestId !== requestSequence) return
    activeUtterance = null
    activeOwner = null
    options.onEnd?.()
  }

  utterance.onerror = (event) => {
    if (requestId !== requestSequence) return
    activeUtterance = null
    activeOwner = null
    options.onError?.(event.error || 'unknown')
  }

  activeUtterance = utterance
  try {
    // Calling speak from the button's click handler preserves user activation.
    synth.resume()
    synth.speak(utterance)
  } catch {
    if (requestId === requestSequence) {
      activeUtterance = null
      activeOwner = null
    }
    options.onError?.('playback-failed')
  }

  return { supported: true, voice }
}

export function pauseArabicSpeech(owner: ArabicSpeechOwner): boolean {
  if (!browserSpeechAvailable() || activeOwner !== owner || !activeUtterance) return false
  window.speechSynthesis.pause()
  return true
}

export function resumeArabicSpeech(owner: ArabicSpeechOwner): boolean {
  if (!browserSpeechAvailable() || activeOwner !== owner || !activeUtterance) return false
  window.speechSynthesis.resume()
  return true
}

export function cancelArabicSpeech(owner?: ArabicSpeechOwner): void {
  if (!browserSpeechAvailable()) return
  if (owner && activeOwner !== owner) return

  requestSequence += 1
  activeOwner = null
  activeUtterance = null
  window.speechSynthesis.cancel()
}


export function makeArabicUtterance(
  text: string,
  voices: SpeechSynthesisVoice[],
  rate = 0.82,
  volume = 1,
): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(cleanSpeechText(text))
  const voice = findArabicVoice(voices)

  utterance.lang = voice?.lang.replace(/_/g, '-') || 'ar-SA'

  if (voice) {
    utterance.voice = voice
  }

  utterance.rate = rate
  utterance.pitch = 1
  utterance.volume = Math.max(0, Math.min(1, volume))

  return utterance
}

