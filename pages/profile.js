import { useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
import { AuthContext, I18nContext, ThemeContext } from './_app'

export default function Profile() {
  const { user, hydrated, login } = useContext(AuthContext)
  const { locale, setLocale } = useContext(I18nContext)
  const { theme, setTheme } = useContext(ThemeContext)
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')
  const [avatar, setAvatar] = useState('')
  const [saved, setSaved] = useState(false)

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

  useEffect(() => {
    if (!hydrated) return
    if (!user) {
      router.push('/login')
      return
    }
    setName(user.name || '')
    setEmail(user.email || '')
    setRole(user.role || '')
    setAvatar(user.avatar || '')
  }, [user, hydrated])

  function handleAvatarUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setAvatar(reader.result)
    }
    reader.readAsDataURL(file)
  }

  function saveProfile(e) {
    e.preventDefault()
    if (!name.trim()) return
    const updated = { ...user, name, email, role, avatar }
    login(updated)

    // Also update in the users list
    const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
    const idx = users.findIndex(u => u.email === user.email)
    if (idx >= 0) {
      users[idx] = { ...users[idx], name, avatar }
      localStorage.setItem('le_kema_users', JSON.stringify(users))
    }

    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  if (!hydrated || !user) {
    return <main className="page"><p>Loading...</p></main>
  }

  return (
    <main className="page">
      <div className="profile-container">
        <h1 className="neon">👤 My Profile</h1>

        <div className="profile-card">
          {/* Avatar */}
          <div className="profile-avatar-section">
            {avatar ? (
              <img src={avatar} className="avatar-lg" alt="profile" />
            ) : (
              <span className="avatar-lg avatar-placeholder">{user.name?.[0]?.toUpperCase() || 'U'}</span>
            )}
            <label className="btn small avatar-upload-btn">
              📷 Change Picture
              <input type="file" accept="image/*" onChange={handleAvatarUpload} hidden />
            </label>
          </div>

          <form onSubmit={saveProfile} className="profile-form">
            <label style={{ display: 'block', marginBottom: 8 }}>
              <span className="muted small">Full Name</span>
              <input value={name} onChange={e => setName(e.target.value)} />
            </label>
            <label style={{ display: 'block', marginBottom: 8 }}>
              <span className="muted small">Email</span>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" />
            </label>
            <label style={{ display: 'block', marginBottom: 8 }}>
              <span className="muted small">Role</span>
              <input value={role} disabled />
            </label>

            <div className="profile-divider"></div>

            <label style={{ display: 'block', marginBottom: 8 }}>
              <span className="muted small">🌐 Language</span>
              <select value={locale} onChange={e => setLocale(e.target.value)}>
                {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
            </label>

            <div className="profile-divider"></div>

            <div style={{ marginBottom: 8 }}>
              <span className="muted small">🌓 Theme</span>
              <div className="theme-toggle" style={{ marginTop: 6 }}>
                <button
                  type="button"
                  className={theme === 'light' ? 'theme-btn active' : 'theme-btn'}
                  onClick={() => setTheme('light')}
                >
                  ☀️ Light
                </button>
                <button
                  type="button"
                  className={theme === 'dark' ? 'theme-btn active' : 'theme-btn'}
                  onClick={() => setTheme('dark')}
                >
                  🌙 Dark
                </button>
              </div>
            </div>

            <button className="btn" type="submit" style={{ width: '100%', marginTop: 12 }}>Save Profile</button>
            {saved && <p style={{ color: '#0a7d3e', fontWeight: 600, textAlign: 'center', marginTop: 8 }}>✓ Profile saved!</p>}
          </form>
        </div>
      </div>
    </main>
  )
}