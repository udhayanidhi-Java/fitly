import { Link, useNavigate } from 'react-router-dom'
import { clearSession, getName } from '../api'
import Logo from './Logo'

export default function AppNav() {
  const navigate = useNavigate()

  function logout() {
    clearSession()
    navigate('/login')
  }

  return (
    <header className="a-nav">
      <div className="a-nav-inner">
        <Link to="/" className="f-logo" aria-label="Fitly home">
          <Logo />
        </Link>
        <nav className="a-nav-links">
          <Link to="/app">Check a resume</Link>
          <Link to="/guides">Guides</Link>
        </nav>
        <div className="a-nav-right">
          <span className="a-user">Hi, {getName()}</span>
          <button className="f-btn f-btn-outline f-btn-sm" onClick={logout}>Log out</button>
        </div>
      </div>
    </header>
  )
}