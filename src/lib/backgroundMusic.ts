// Background music is kept outside the DOM so it is not treated as lesson audio by SFX.
let installed = false

export function installBackgroundMusic(): void {
  if (installed || typeof document === 'undefined') return
  installed = true

  const music = new Audio(`${import.meta.env.BASE_URL}audio/arabic-city-background.mp3`)
  music.loop = true
  music.volume = 0.15
  music.preload = 'none'
  const key = 'arabic-learning-bgm-enabled'
  let enabled = true
  try { enabled = localStorage.getItem(key) !== 'false' } catch { /* optional */ }
  let activated = false
  let starting = false
  let quietUntil = 0

  const lessonPlaying = () => Array.from(document.querySelectorAll<HTMLMediaElement>('audio, video'))
    .some((media) => !media.paused && !media.ended) ||
    Boolean(window.speechSynthesis?.speaking && !window.speechSynthesis.paused)

  const shouldPlay = () => enabled && activated && !document.hidden && !lessonPlaying() && Date.now() >= quietUntil
  const sync = () => {
    if (!shouldPlay()) {
      if (!music.paused) music.pause()
      return
    }
    if (!music.paused || starting) return
    starting = true
    void music.play().then(() => {
      if (!shouldPlay()) music.pause()
    }).catch(() => { /* Browser may require another user gesture. */ }).finally(() => { starting = false })
  }

  const control = document.createElement('button')
  control.type = 'button'
  control.setAttribute('data-no-sfx', '')
  control.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:1000;border:1px solid #64748b;border-radius:999px;background:#17243a;color:#fff;padding:9px 14px;font:600 12px system-ui,sans-serif;box-shadow:0 3px 12px #0003;cursor:pointer;'
  const updateControl = () => {
    control.textContent = enabled ? '♫ Musik ON' : '♫ Musik OFF'
    control.setAttribute('aria-pressed', String(enabled))
    control.setAttribute('aria-label', enabled ? 'Matikan musik latar' : 'Aktifkan musik latar')
  }
  updateControl()
  control.addEventListener('click', () => {
    enabled = !enabled
    activated = true
    try { localStorage.setItem(key, String(enabled)) } catch { /* optional */ }
    updateControl()
    sync()
  })
  document.body.appendChild(control)

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return
    if (event.target.closest('[data-no-sfx]')) return
    activated = true
    // Pause immediately when a learner requests pronunciation, including speech synthesis.
    if (event.target.closest('.audio-play, .audio-replay, .mufradat-speak, .location-vocab-speak, .core-vocab-speak') ||
      /dengarkan|putar audio|ulangi audio/i.test(event.target.closest('button')?.getAttribute('aria-label') ?? '')) {
      quietUntil = Date.now() + 800
      music.pause()
    }
    sync()
  }, true)
  document.addEventListener('play', () => { music.pause() }, true)
  document.addEventListener('pause', sync, true)
  document.addEventListener('ended', sync, true)
  document.addEventListener('visibilitychange', sync)
  // Covers browser speech and lesson audio elements removed during navigation.
  window.setInterval(() => { if (activated) sync() }, 200)
}
