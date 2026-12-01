import { NavLink, useNavigate } from 'react-router-dom'
import { clearSession, getToken } from '../api'
import Logo from './Logo'

const linkStyle = ({ isActive }) => ({
  color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
  textDecoration: 'none',
  fontSize: 14,
  fontWeight: 600,
  padding: '8px 14px',
  borderRadius: 10,
  background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
  transition: 'all 0.2s ease',
})

export default function AppNav() {
  const navigate = useNavigate()
  const loggedIn = Boolean(getToken())

  function logout() {
    clearSession()
    navigate('/login')
  }

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 10,
        padding: '12px 24px',
        background: 'rgba(10,10,10,0.7)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <NavLink to="/" style={{ textDecoration: 'none' }}>
        <Logo />
      </NavLink>

      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        {loggedIn && (
          <>
            <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
            <NavLink to="/app" style={linkStyle}>New match</NavLink>
          </>
        )}
        <NavLink to="/guides" style={linkStyle}>Guides</NavLink>
        <NavLink to="/templates" style={linkStyle}>Templates</NavLink>
        {loggedIn ? (
          <button
            onClick={logout}
            style={{
              marginLeft: 8,
              padding: '8px 16px',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'transparent',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Log out
          </button>
        ) : (
          <NavLink to="/login" style={linkStyle}>Login</NavLink>
        )}
      </div>
    </nav>
  )
}