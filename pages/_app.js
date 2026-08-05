import '../styles/globals.css'
import { useState, createContext, useEffect } from 'react'
import en from '../locales/en.json'
import tl from '../locales/tl.json'
import hil from '../locales/hil.json'

export const I18nContext = createContext()
export const AuthContext = createContext()

function loadCurrentUser(){
  if (typeof window === 'undefined') return null
  try { return JSON.parse(localStorage.getItem('le_kema_user') || 'null') } catch { return null }
}

function MyApp({ Component, pageProps }) {
  const [locale, setLocale] = useState('en')
  const translations = { en, tl, hil }

  const t = (key) => {
    const parts = key.split('.')
    let cur = translations[locale]
    for (const p of parts) {
      cur = cur?.[p]
      if (!cur) return key
    }
    return cur
  }

  const [user, setUser] = useState(() => loadCurrentUser())

  useEffect(()=>{
    const handler = () => setUser(loadCurrentUser())
    window.addEventListener('storage', handler)
    return ()=> window.removeEventListener('storage', handler)
  },[])

  const login = (u) => { localStorage.setItem('le_kema_user', JSON.stringify(u)); setUser(u) }
  const logout = () => { localStorage.removeItem('le_kema_user'); setUser(null) }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      <AuthContext.Provider value={{ user, login, logout }}>
        <Component {...pageProps} />
      </AuthContext.Provider>
    </I18nContext.Provider>
  )
}

export default MyApp
