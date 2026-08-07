import Link from 'next/link'
import { useState, useContext } from 'react'
import { I18nContext, AuthContext, ThemeContext } from '../pages/_app'

export default function Navbar(){
  const { locale, setLocale, t } = useContext(I18nContext)
  const { user, logout } = useContext(AuthContext)
  const { theme, setTheme } = useContext(ThemeContext)
  const [open, setOpen] = useState(false)

  const links = [
    { href: '/', label: '🏠 Home' },
    { href: '/lessons/atoms', label: '📚 Lessons' },
    { href: '/classrooms', label: '🏫 Classrooms' },
    { href: '/members', label: '👥 Members' },
    { href: '/leaderboard', label: '🏆 Leaderboard' },
    { href: '/message-admin', label: '💬 Message Admin' },
  ]

  if (user && user.role === 'admin') {
    links.push({ href: '/admin', label: '🛡️ Admin' })
  }

  const languages = [
    { code: 'en', label: '🇬🇧 English' },
    { code: 'ja', label: '🇯🇵 Japanese' },
    { code: 'zh', label: '🇨🇳 Chinese' },
    { code: 'es', label: '🇪🇸 Spanish' },
    { code: 'fr', label: '🇫🇷 French' },
    { code: 'tl', label: '🇵🇭 Tagalog' },
    { code: 'ceb', label: '🇵🇭 Bisaya' },
    { code: 'hil', label: '🇵🇭 Hiligaynon' },
  ]

  const avatar = user?.avatar || ''

  return (
    <nav className="nav">
      <div className="brand">LeKeMa</div>

      {/* Toggle bar button */}
      <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="dropdown-menu">
          <div className="dropdown-scroll">
            {/* Profile at top */}
            {user && (
              <Link href="/profile" className="dropdown-profile" onClick={() => setOpen(false)}>
                {avatar ? <img src={avatar} className="avatar-md" alt="profile" /> : <span className="avatar-md avatar-placeholder">{user.name?.[0]?.toUpperCase() || 'U'}</span>}
                <div>
                  <strong>{user.name}</strong>
                  <div className="muted small">{user.role}</div>
                </div>
              </Link>
            )}

            <div className="dropdown-divider"></div>

            {links.map(l => (
              <Link key={l.href} href={l.href} className="dropdown-item" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}

            <div className="dropdown-divider"></div>

            {/* Theme toggle */}
            <div className="dropdown-theme">
              <span className="dropdown-label">🌓 Theme</span>
              <div className="theme-toggle">
                <button
                  className={theme === 'light' ? 'theme-btn active' : 'theme-btn'}
                  onClick={() => setTheme('light')}
                >
                  ☀️ Light
                </button>
                <button
                  className={theme === 'dark' ? 'theme-btn active' : 'theme-btn'}
                  onClick={() => setTheme('dark')}
                >
                  🌙 Dark
                </button>
              </div>
            </div>

            {/* Language selector */}
            <div className="dropdown-locale">
              <span className="dropdown-label">🌐 Language</span>
              <select value={locale} onChange={e=>setLocale(e.target.value)}>
                {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </div>

            <div className="dropdown-divider"></div>

            {user ? (
              <button className="btn ghost small dropdown-item-btn" onClick={() => { logout(); setOpen(false) }}>Logout</button>
            ) : (
              <Link href="/login" className="btn small dropdown-item-btn" onClick={() => setOpen(false)}>{t('nav.login')}</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}