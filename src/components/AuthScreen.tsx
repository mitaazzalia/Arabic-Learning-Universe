import { useState, type FormEvent } from 'react'
import {
  ArrowRight, AudioLines, BookOpen, Check, Eye, EyeOff, GraduationCap,
  LockKeyhole, Mail, MapPinned, ShieldCheck, Sparkles, UserRound, Users,
} from 'lucide-react'
import { supabase } from '../lib/supabase'

type AuthMode = 'login' | 'signup'
type AccountType = 'student' | 'teacher'
type GradeLevel = 'SMP' | 'SMA'

interface AuthScreenProps {
  onPreview: () => void
}

function CityIllustration() {
  return (
    <div className="auth-city-scene" aria-label="Ilustrasi kota belajar Bahasa Arab">
      <div className="auth-orbit auth-orbit-one" />
      <div className="auth-orbit auth-orbit-two" />
      <span className="auth-scene-star star-a">✦</span>
      <span className="auth-scene-star star-b">✧</span>
      <span className="auth-scene-star star-c">✦</span>
      <span className="auth-scene-star star-d">✧</span>
      <div className="auth-floating-word word-one"><span>بَيْتٌ</span><small>Rumah</small></div>
      <div className="auth-floating-word word-two"><span>مَدْرَسَةٌ</span><small>Sekolah</small></div>
      <svg className="auth-city-svg" viewBox="0 0 760 430" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="citySky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#253b72"/><stop offset="1" stopColor="#101b3c"/></linearGradient>
          <linearGradient id="cityGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6de0d0" stopOpacity=".95"/><stop offset="1" stopColor="#4e83c8" stopOpacity=".62"/></linearGradient>
          <linearGradient id="cityGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe2a0"/><stop offset="1" stopColor="#e9a95e"/></linearGradient>
          <filter id="cityGlow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="385" cy="376" rx="310" ry="31" fill="#050a1c" opacity=".55"/>
        <path d="M55 344 Q180 302 282 334 T520 325 T720 340 V390 H55Z" fill="#172b53" stroke="#41618c" strokeWidth="2"/>
        <path d="M70 354 Q205 322 315 348 T700 349" fill="none" stroke="#58c8c2" strokeOpacity=".45" strokeWidth="2"/>
        <g opacity=".88">
          <path d="M103 339 V221 H181 V339Z" fill="#1b2b52" stroke="#5c7ba7" strokeWidth="2"/>
          <path d="M118 239 H166 V254 H118Z M118 269 H166 V284 H118Z M118 299 H166 V314 H118Z" fill="url(#cityGlass)" opacity=".8"/>
          <path d="M188 339 V174 H270 V339Z" fill="#1c315c" stroke="#6884b0" strokeWidth="2"/>
          <path d="M205 193 H253 V210 H205Z M205 225 H253 V242 H205Z M205 257 H253 V274 H205Z M205 289 H253 V306 H205Z" fill="url(#cityGlass)"/>
          <path d="M493 339 V205 H575 V339Z" fill="#1b2d55" stroke="#6583af" strokeWidth="2"/>
          <path d="M509 223 H559 V241 H509Z M509 255 H559 V273 H509Z M509 287 H559 V305 H509Z" fill="url(#cityGlass)"/>
          <path d="M587 339 V240 H658 V339Z" fill="#1b2b50" stroke="#5a79a5" strokeWidth="2"/>
          <path d="M601 257 H644 V272 H601Z M601 285 H644 V300 H601Z" fill="url(#cityGlass)"/>
        </g>
        <g filter="url(#cityGlow)">
          <path d="M278 342 V184 L380 91 L482 184 V342Z" fill="#263e70" stroke="#8ba8d2" strokeWidth="3"/>
          <path d="M258 187 L380 75 L502 187 L481 203 L380 110 L279 203Z" fill="url(#cityGold)" stroke="#ffe7b2" strokeWidth="2"/>
          <path d="M302 206 H458 V342 H302Z" fill="#15294f" stroke="#91a9d0" strokeWidth="3"/>
          <path d="M321 226 H439 V286 H321Z" fill="url(#cityGlass)" stroke="#b6f6e7" strokeWidth="3"/>
          <path d="M355 342 V290 Q380 257 405 290 V342Z" fill="#e8b56d" stroke="#ffe4ae" strokeWidth="3"/>
          <path d="M380 76 V41" stroke="#ffe2a0" strokeWidth="3"/>
          <path d="M380 42 L414 52 L380 64Z" fill="#ffcb7b"/>
          <circle cx="380" cy="182" r="14" fill="#ffe2a0" opacity=".95"/>
          <path d="M380 171 V193 M369 182 H391" stroke="#263b68" strokeWidth="3" strokeLinecap="round"/>
        </g>
        <path d="M82 368 H681" stroke="#65d6c7" strokeWidth="3" strokeLinecap="round" opacity=".7"/>
        <path d="M145 382 H614" stroke="#eab76f" strokeWidth="2" strokeLinecap="round" opacity=".55"/>
        <g fill="#e9f5ff" opacity=".8"><circle cx="91" cy="94" r="2"/><circle cx="221" cy="74" r="2.5"/><circle cx="544" cy="78" r="2"/><circle cx="666" cy="144" r="2.5"/><circle cx="615" cy="40" r="1.8"/><circle cx="145" cy="160" r="1.7"/></g>
      </svg>
      <div className="auth-scene-caption"><span className="auth-scene-caption-icon"><Sparkles size={14}/></span><span><strong>37 tempat untuk dijelajahi</strong><small>Satu kota, banyak cerita dalam Bahasa Arab</small></span></div>
    </div>
  )
}

export default function AuthScreen({ onPreview }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('login')
  const [accountType, setAccountType] = useState<AccountType>('student')
  const [fullName, setFullName] = useState('')
  const [grade, setGrade] = useState<GradeLevel>('SMP')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const configured = Boolean(supabase)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setNotice('')
    if (!supabase) {
      setError('Koneksi Supabase belum diatur. Kamu masih bisa membuka pratinjau website, tetapi login sungguhan belum aktif.')
      return
    }
    setBusy(true)
    try {
      if (mode === 'login') {
        const { error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (loginError) throw loginError
      } else {
        const { data, error: signupError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              display_name: fullName.trim(),
              grade_level: grade,
              requested_role: accountType,
            },
            emailRedirectTo: window.location.origin,
          },
        })
        if (signupError) throw signupError
        if (data.session) {
          setNotice(accountType === 'teacher'
            ? 'Akun berhasil dibuat. Permintaan akses guru akan menunggu persetujuan administrator.'
            : 'Akun berhasil dibuat. Selamat datang di Arabic Learning City!')
        } else {
          setNotice(accountType === 'teacher'
            ? 'Pendaftaran diterima. Silakan verifikasi email. Permintaan akses guru akan ditinjau administrator.'
            : 'Pendaftaran berhasil dikirim. Silakan buka email untuk verifikasi akun sebelum masuk.')
        }
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Terjadi kendala. Silakan coba kembali.')
    } finally {
      setBusy(false)
    }
  }

  const resetPassword = async () => {
    setError('')
    setNotice('')
    if (!supabase) {
      setError('Koneksi Supabase belum diatur.')
      return
    }
    if (!email.trim()) {
      setError('Masukkan email terlebih dahulu, lalu pilih Lupa kata sandi.')
      return
    }
    setBusy(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/` })
    setBusy(false)
    if (resetError) setError(resetError.message)
    else setNotice('Tautan untuk mengatur ulang kata sandi telah dikirim ke email kamu.')
  }

  return (
    <main className="auth-screen">
      <div className="auth-background-glow auth-glow-left" />
      <div className="auth-background-glow auth-glow-right" />
      <div className="auth-screen-inner">
        <section className="auth-hero">
          <div className="auth-brand-lockup">
            <div className="auth-brand-icon"><BookOpen size={24}/><span>ع</span></div>
            <div><strong>ARABIC LEARNING CITY</strong><small>مَدِينَةُ اللُّغَةِ الْعَرَبِيَّةِ</small></div>
          </div>
          <div className="auth-hero-copy">
            <div className="auth-kicker"><span /> THE CITY IS YOUR CLASSROOM</div>
            <h1>Bahasa Arab, <em>hidup</em> di setiap sudut kota.</h1>
            <p>Jelajahi tempat yang kamu kenal, temukan kosakata baru, dengarkan percakapan, dan bangun kemampuan Bahasa Arab langkah demi langkah.</p>
            <div className="auth-feature-row">
              <div><span><MapPinned size={17}/></span><strong>37 lokasi</strong><small>Belajar kontekstual</small></div>
              <div><span><BookOpen size={17}/></span><strong>633 mufradat</strong><small>Kamus tematik</small></div>
              <div><span><AudioLines size={17}/></span><strong>Audio Arab</strong><small>Latihan menyimak</small></div>
            </div>
          </div>
          <CityIllustration />
          <div className="auth-hero-footer"><span>اقْرَأْ · اِسْتَمِعْ · تَكَلَّمْ</span><span>LEARN THE LANGUAGE. EXPLORE THE WORLD.</span></div>
        </section>

        <section className="auth-panel-wrap">
          <div className="auth-panel">
            <div className="auth-panel-topline"><span className="auth-panel-orb"><GraduationCap size={17}/></span><span>RUANG BELAJAR DIGITAL</span><span className="auth-secure"><ShieldCheck size={13}/> SECURE ACCESS</span></div>
            <div className="auth-panel-heading">
              <span className="auth-panel-eyebrow">{mode === 'login' ? 'SENANG BERTEMU KEMBALI' : 'MULAI PETUALANGANMU'}</span>
              <h2>{mode === 'login' ? 'Selamat datang!' : 'Buat akun baru'}</h2>
              <p>{mode === 'login' ? 'Masuk untuk melanjutkan perjalanan belajarmu.' : 'Bergabunglah dan mulai menjelajahi Kota Bahasa Arab.'}</p>
            </div>
            <div className="auth-mode-switch" role="tablist" aria-label="Jenis autentikasi">
              <button className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError(''); setNotice('') }} type="button" role="tab" aria-selected={mode === 'login'}>Masuk</button>
              <button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setError(''); setNotice('') }} type="button" role="tab" aria-selected={mode === 'signup'}>Daftar akun</button>
            </div>
            <form className="auth-form" onSubmit={submit}>
              {mode === 'signup' && <>
                <label className="auth-field"><span>Nama lengkap</span><div className="auth-input-wrap"><UserRound size={17}/><input autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Masukkan nama lengkap" required minLength={2}/></div></label>
                <div className="auth-form-row">
                  <label className="auth-field"><span>Jenjang belajar</span><select value={grade} onChange={(event) => setGrade(event.target.value as GradeLevel)}><option value="SMP">SMP / MTs</option><option value="SMA">SMA / MA</option></select></label>
                  <div className="auth-field"><span>Daftar sebagai</span><div className="auth-role-switch"><button type="button" className={accountType === 'student' ? 'selected' : ''} onClick={() => setAccountType('student')}><GraduationCap size={14}/> Siswa</button><button type="button" className={accountType === 'teacher' ? 'selected' : ''} onClick={() => setAccountType('teacher')}><Users size={14}/> Guru</button></div></div>
                </div>
                {accountType === 'teacher' && <div className="auth-teacher-note"><ShieldCheck size={15}/> Pendaftaran guru memerlukan persetujuan administrator sebelum fitur pengelolaan kelas dapat digunakan.</div>}
              </>}
              <label className="auth-field"><span>Email</span><div className="auth-input-wrap"><Mail size={17}/><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" required/></div></label>
              <label className="auth-field"><span>Kata sandi</span><div className="auth-input-wrap"><LockKeyhole size={17}/><input type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === 'login' ? 'Masukkan kata sandi' : 'Minimal 8 karakter'} required minLength={8}/><button className="auth-password-toggle" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div></label>
              {mode === 'login' && <button className="auth-forgot" type="button" onClick={resetPassword} disabled={busy}>Lupa kata sandi?</button>}
              {error && <div className="auth-feedback auth-error" role="alert">{error}</div>}
              {notice && <div className="auth-feedback auth-success" role="status"><Check size={16}/><span>{notice}</span></div>}
              <button className="auth-submit" type="submit" disabled={busy || !configured}>{busy ? <span className="auth-spinner"/> : <>{mode === 'login' ? 'Masuk ke kota' : 'Buat akun'} <ArrowRight size={17}/></>}</button>
              {!configured && <div className="auth-config-note"><LockKeyhole size={15}/><span>Login akun akan aktif setelah alamat dan publishable key Supabase dimasukkan ke file <code>.env.local</code>.</span></div>}
            </form>
            <div className="auth-panel-divider"><span>atau</span></div>
            <button className="auth-preview-button" type="button" onClick={onPreview}>Jelajahi pratinjau tanpa akun <ArrowRight size={15}/></button>
            <p className="auth-terms">Dengan melanjutkan, kamu setuju menggunakan ruang belajar ini secara bertanggung jawab.</p>
          </div>
          <div className="auth-panel-foot"><span><span className="auth-online-dot"/> PLATFORM PEMBELAJARAN</span><span>© ARABIC LEARNING CITY</span></div>
        </section>
      </div>
    </main>
  )
}


export function PasswordRecoveryScreen({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setNotice('')
    if (password.length < 8) {
      setError('Kata sandi baru minimal 8 karakter.')
      return
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi kata sandi belum sama.')
      return
    }
    if (!supabase) {
      setError('Koneksi Supabase belum tersedia.')
      return
    }
    setBusy(true)
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (updateError) setError(updateError.message)
    else setNotice('Kata sandi berhasil diperbarui. Kamu bisa melanjutkan ke Kota Bahasa Arab.')
  }

  return (
    <main className="auth-screen auth-recovery-screen">
      <div className="auth-screen-inner auth-recovery-inner">
        <section className="auth-panel-wrap">
          <div className="auth-panel">
            <div className="auth-panel-topline"><span className="auth-panel-orb"><LockKeyhole size={17}/></span><span>PEMULIHAN AKUN</span><span className="auth-secure"><ShieldCheck size={13}/> SECURE ACCESS</span></div>
            <div className="auth-panel-heading"><span className="auth-panel-eyebrow">KATA SANDI BARU</span><h2>Atur ulang kata sandi</h2><p>Buat kata sandi baru untuk akun Arabic Learning City.</p></div>
            <form className="auth-form auth-recovery-form" onSubmit={submit}>
              <label className="auth-field"><span>Kata sandi baru</span><div className="auth-input-wrap"><LockKeyhole size={17}/><input type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimal 8 karakter" required minLength={8}/></div></label>
              <label className="auth-field"><span>Ulangi kata sandi baru</span><div className="auth-input-wrap"><LockKeyhole size={17}/><input type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Ketik ulang kata sandi" required minLength={8}/></div></label>
              {error && <div className="auth-feedback auth-error" role="alert">{error}</div>}
              {notice && <div className="auth-feedback auth-success" role="status"><Check size={16}/><span>{notice}</span></div>}
              {notice ? <button className="auth-submit" type="button" onClick={onDone}>Lanjutkan <ArrowRight size={17}/></button> : <button className="auth-submit" type="submit" disabled={busy}>{busy ? <span className="auth-spinner"/> : <>Simpan kata sandi <ArrowRight size={17}/></>}</button>}
            </form>
          </div>
        </section>
      </div>
    </main>
  )
}
