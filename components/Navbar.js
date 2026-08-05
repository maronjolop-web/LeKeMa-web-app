import Link from 'next/link'
import { useContext } from 'react'
import { I18nContext } from '../pages/_app'

export default function Navbar(){
  const { locale, setLocale, t } = useContext(I18nContext)
  const user = typeof window !== 'undefined' && JSON.parse(localStorage.getItem('le_kema_user') || 'null')

  return (
    <nav className="nav">
      <div className="brand">LeKeMa</div>
      <div className="links">
        <Link href="/">{t('nav.home')}</Link>
        <Link href="/lessons/atoms">{t('nav.lessons')}</Link>
        <Link href="/leaderboard">{t('nav.leaderboard')}</Link>
        <select value={locale} onChange={e=>setLocale(e.target.value)}>
          <option value="en">EN</option>
          <option value="tl">Fil</option>
          <option value="hil">HIL</option>
        </select>
        {user ? <span className="user">{user.name}</span> : <Link href="/login" className="btn small">{t('nav.login')}</Link>}
      </div>
    </nav>
  )
}
