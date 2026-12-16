import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound, ShieldCheck, Activity, Globe2 } from 'lucide-react'
import Brand from './Brand'
import { isFirebaseConfigured } from '../firebase'
import { loginWithEmail, registerWithEmail } from '../services/authService'

export default function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setBusy(true)
    try {
      if (isSignup) {
        await registerWithEmail(name, email, password)
        setSuccess('Account created successfully. You can continue to the workspace.')
      } else {
        await loginWithEmail(email, password)
      }
      navigate('/workspace')
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="visual-glow glow-one" />
        <div className="visual-glow glow-two" />
        <div className="visual-top"><Brand /></div>
        <div className="visual-content">
          <div className="eyebrow"><span className="pulse-dot" /> ONE PLATFORM. EIGHT DEPARTMENTS.</div>
          <h1>Public services,<br /><span>connected intelligently.</span></h1>
          <p>One trusted place to report civic issues, reach the right department, and follow every request through to resolution.</p>
          <div className="visual-stats">
            <div><strong>08</strong><span>Specialist departments</span></div>
            <div><strong>01</strong><span>Unified entry point</span></div>
            <div><strong>24/7</strong><span>Request visibility</span></div>
          </div>
        </div>
        <div className="visual-footer"><span>SMART MULTI-AGENT ZONE</span><span>BUILT FOR BETTER CIVIC SERVICES</span></div>
      </section>

      <section className="auth-panel">
        <div className="auth-mobile-brand"><Brand /></div>
        <div className="auth-card">
          <div className="auth-icon"><ShieldCheck size={23} /></div>
          <div className="auth-heading">
            <div className="eyebrow muted-eyebrow">{isSignup ? 'GET STARTED' : 'WELCOME BACK'}</div>
            <h2>{isSignup ? 'Create your account' : 'Sign in to your workspace'}</h2>
            <p>{isSignup ? 'Create a citizen account to access civic services.' : 'Enter your details to continue to SmartZone.'}</p>
          </div>

          {!isFirebaseConfigured && (
            <div className="notice"><strong>Firebase setup required</strong><span>Add your Firebase configuration to <code>frontend/.env</code>. Authentication is not in demo mode.</span></div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            {isSignup && <label className="field"><span>Full name</span><div className="input-wrap"><UserRound size={17} /><input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required autoComplete="name" /></div></label>}
            <label className="field"><span>Email address</span><div className="input-wrap"><Mail size={17} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" required autoComplete="email" /></div></label>
            <label className="field"><span>Password</span><div className="input-wrap"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required minLength={6} autoComplete={isSignup ? 'new-password' : 'current-password'} /><button className="icon-button" type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            {error && <div className="form-error" role="alert">{error}</div>}
            {success && <div className="form-success">{success}</div>}
            <button className="primary-button" type="submit" disabled={busy || !isFirebaseConfigured}>{busy ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'} <ArrowRight size={17} /></button>
          </form>

          <div className="auth-switch">{isSignup ? 'Already have an account?' : "Don't have an account?"} <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Sign in' : 'Create account'}</Link></div>
          <div className="auth-security"><LockKeyhole size={14} /> Secure authentication powered by Firebase</div>
        </div>
        <div className="panel-bottom"><span>© 2026 Smart Multi-Agent Zone</span><span>ENGLISH · اردو</span></div>
      </section>
    </main>
  )
}
