import { Link } from 'react-router-dom'
import { getToken } from '../api'
import Logo from './Logo'

export default function Navbar() {
  const loggedIn = Boolean(getToken())
  return (
    <nav className="f-nav">
      <div className="f-nav-inner">
        <Link to="/" className="f-logo" aria-label="Fitly home">
          <Logo />
        </Link>
        <div className="f-nav-links">
          <Link to="/">Home</Link>
          <a href="/#features">Features</a>
          <a href="/#score">Scoring</a>
          <Link to="/guides">Guides</Link>
          <a href="/#faq">FAQ</a>
          <Link to="/privacy">Privacy</Link>
        </div>
        <div className="f-nav-right">
          {loggedIn ? (
            <Link className="f-btn f-btn-sm" to="/dashboard">Dashboard</Link>
          ) : (
            <>
              <Link className="f-btn f-btn-outline f-btn-sm" to="/login">Login</Link>
              <Link className="f-btn f-btn-sm" to="/login?mode=signup">Get started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}