import '../styles/globals.css'
import { useState, createContext, useEffect } from 'react'
import Navbar from '../components/Navbar'
import en from '../locales/en.json'
import tl from '../locales/tl.json'
import hil from '../locales/hil.json'
import ja from '../locales/ja.json'
import zh from '../locales/zh.json'
import es from '../locales/es.json'
import fr from '../locales/fr.json'
import ceb from '../locales/ceb.json'

export const I18nContext = createContext()
export const AuthContext = createContext()
export const ThemeContext = createContext()

function loadCurrentUser(){
  if (typeof window === 'undefined') return null
  try { return JSON.parse(localStorage.getItem('le_kema_user') || 'null') } catch { return null }
}

function loadLocale(){
  if (typeof window === 'undefined') return 'en'
  try { return localStorage.getItem('le_kema_locale') || 'en' } catch { return 'en' }
}

function loadTheme(){
  if (typeof window === 'undefined') return 'light'
  try { return localStorage.getItem('le_kema_theme') || 'light' } catch { return 'light' }
}

function MyApp({ Component, pageProps }) {
  const [locale, setLocale] = useState('en')
  const [theme, setTheme] = useState('light')
  const translations = { en, tl, hil, ja, zh, es, fr, ceb }

  const t = (key) => {
    const parts = key.split('.')
    let cur = translations[locale]
    for (const p of parts) {
      cur = cur?.[p]
      if (!cur) return key
    }
    return cur
  }

  const [user, setUser] = useState(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(()=>{
    setUser(loadCurrentUser())
    setLocale(loadLocale())
    setTheme(loadTheme())
    setHydrated(true)
    const handler = () => setUser(loadCurrentUser())
    window.addEventListener('storage', handler)
    return ()=> window.removeEventListener('storage', handler)
  },[])

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
  },[theme])

  const changeLocale = (l) => { localStorage.setItem('le_kema_locale', l); setLocale(l) }
  const changeTheme = (th) => { localStorage.setItem('le_kema_theme', th); setTheme(th) }

  const login = (u) => { localStorage.setItem('le_kema_user', JSON.stringify(u)); setUser(u) }
  const logout = () => { localStorage.removeItem('le_kema_user'); setUser(null) }

  return (
    <I18nContext.Provider value={{ locale, setLocale: changeLocale, t }}>
      <ThemeContext.Provider value={{ theme, setTheme: changeTheme }}>
        <AuthContext.Provider value={{ user, login, logout, hydrated }}>
          <Navbar />
          <Component {...pageProps} />
        </AuthContext.Provider>
      </ThemeContext.Provider>
    </I18nContext.Provider>
  )
}

export default MyApp