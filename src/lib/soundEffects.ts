// Original, short game feedback tones. No external files or dependencies.
export type SoundEffect = 'click' | 'location' | 'open' | 'correct' | 'incorrect' | 'success' | 'unlock' | 'complete'

type Tone = [frequency: number, offset: number, duration: number, volume: number, shape?: OscillatorType]
const tones: Record<SoundEffect, Tone[]> = {
  click: [[640, 0, 0.065, 0.045, 'sine']],
  location: [[660, 0, 0.11, 0.065], [990, 0.075, 0.16, 0.055]],
  open: [[440, 0, 0.09, 0.04], [660, 0.055, 0.13, 0.05]],
  correct: [[784, 0, 0.14, 0.075], [1046.5, 0.095, 0.24, 0.07]],
  incorrect: [[330, 0, 0.12, 0.045], [262, 0.1, 0.17, 0.045]],
  success: [[523.25, 0, 0.16, 0.06], [659.25, 0.12, 0.16, 0.06], [783.99, 0.24, 0.18, 0.065], [1046.5, 0.36, 0.33, 0.07]],
  unlock: [[587.33, 0, 0.12, 0.05], [880, 0.085, 0.15, 0.06], [1174.66, 0.18, 0.26, 0.055]],
  complete: [[523.25, 0, 0.18, 0.06], [659.25, 0.11, 0.18, 0.06], [783.99, 0.22, 0.2, 0.06], [1046.5, 0.34, 0.4, 0.065], [659.25, 0.34, 0.38, 0.025]],
}
const storageKey = 'arabic-learning-sfx-enabled'
let enabled = true
try { enabled = window.localStorage.getItem(storageKey) !== 'false' } catch { /* Storage is optional. */ }
let context: AudioContext | undefined
let lastClick = -Infinity
let generation = 0
const active = new Set<OscillatorNode>()

export function isSoundEffectsEnabled(): boolean { return enabled }

function stopEffects(): void {
  generation += 1
  for (const oscillator of active) {
    try { oscillator.stop() } catch { /* Already ended. */ }
  }
  active.clear()
}

export function setSoundEffectsEnabled(value: boolean): void {
  enabled = value
  if (!value) stopEffects()
  try { window.localStorage.setItem(storageKey, String(value)) } catch { /* Storage is optional. */ }
}

function lessonAudioPlaying(): boolean {
  if (typeof document === 'undefined') return false
  return Array.from(document.querySelectorAll('audio, video')).some((media) => {
    const element = media as HTMLMediaElement
    return !element.paused && !element.ended
  }) || Boolean(window.speechSynthesis?.speaking && !window.speechSynthesis.paused)
}

export function playSoundEffect(effect: SoundEffect): void {
  if (!enabled || typeof window === 'undefined' || lessonAudioPlaying()) return
  const now = window.performance.now()
  if (effect === 'click' && now - lastClick < 85) return
  if (effect === 'click') lastClick = now
  try {
    const AudioContextClass = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!context || context.state === 'closed') context = new AudioContextClass()
    const ctx = context
    const ticket = generation
    const play = () => {
      if (!enabled || ticket !== generation || lessonAudioPlaying() || ctx.state !== 'running') return
      const start = ctx.currentTime + 0.012
      for (const [frequency, offset, duration, volume, shape = 'sine'] of tones[effect]) {
        const oscillator = ctx.createOscillator()
        const gain = ctx.createGain()
        const at = start + offset
        oscillator.type = shape
        oscillator.frequency.setValueAtTime(frequency, at)
        gain.gain.setValueAtTime(0.0001, at)
        gain.gain.exponentialRampToValueAtTime(volume, at + 0.012)
        gain.gain.exponentialRampToValueAtTime(0.0001, at + duration)
        oscillator.connect(gain)
        gain.connect(ctx.destination)
        active.add(oscillator)
        oscillator.onended = () => { active.delete(oscillator); oscillator.disconnect(); gain.disconnect() }
        oscillator.start(at)
        oscillator.stop(at + duration + 0.02)
      }
    }
    if (ctx.state === 'running') play()
    else void ctx.resume().then(play).catch(() => { /* Audio may be blocked by browser policy. */ })
  } catch { /* Sound must never interrupt navigation or evaluation. */ }
}

// Install once at app startup. Feedback is restricted to interactive UI,
// not typing, narration controls, or disabled buttons.
let installed = false
export function installSoundEffects(): void {
  if (installed || typeof document === 'undefined') return
  installed = true
  document.addEventListener('play', stopEffects, true)
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return
    const target = event.target.closest('button, a[href], [role="button"]')
    if (!target || target.matches(':disabled, [aria-disabled="true"]') || target.closest('[data-no-sfx]')) return
    if (target.closest('.audio-player, .mufradat-speak, .location-vocab-speak, .core-vocab-speak') || /dengarkan|putar audio|jeda audio|ulangi audio/i.test(target.getAttribute('aria-label') ?? '')) {
      stopEffects()
      return
    }
    if (target.matches('.quiz-submit')) return // QuizPanel supplies its own result sound.
    if (target.matches('.lesson-tab, .inline-next, .transcript-toggle')) playSoundEffect('open')
    else if (target.matches('.quick-district-card, .planet-label, .sidebar-districts button')) playSoundEffect('location')
    else playSoundEffect('click')
  }, true)
}
