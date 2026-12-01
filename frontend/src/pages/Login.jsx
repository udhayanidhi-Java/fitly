import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api, saveSession } from '../api'
import Navbar from '../components/Navbar'

export default function Login() {
  const [params] = useSearchParams()
  const [mode, setMode] = useState(params.get('mode') === 'signup' ? 'register' : 'login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function switchMode(next) {
    setMode(next)
    setError('')
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const body = mode === 'login' ? { email, password } : { name, email, password }
      const data = await api(`/api/auth/${mode}`, { method: 'POST', body })
      saveSession(data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="f-auth">
        <div className="f-auth-card">
          <div className="f-tabs" role="tablist">
            <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>
              Sign in
            </button>
            <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => switchMode('register')}>
              Sign up
            </button>
          </div>

          <p className="f-auth-intro">
            {mode === 'login'
              ? 'Welcome back! Sign in to see your saved resumes and match results.'
              : 'Create a free account to check your resume against any job.'}
          </p>

          {error && <div className="f-error" role="alert">{error}</div>}

          <form onSubmit={submit}>
            {mode === 'register' && (
              <div className="f-field">
                <label htmlFor="name">Name</label>
                <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required />
              </div>
            )}
            <div className="f-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="f-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={mode === 'register' ? 8 : undefined}
                maxLength={72}
                required
              />
              {mode === 'register' && <span className="f-hint">At least 8 characters</span>}
            </div>
            <button className="f-btn f-btn-block" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="f-auth-foot">
            By continuing you agree to use Fitly responsibly. Your resumes are visible only to your account.
          </p>
        </div>
      </main>
    </>
  )
}