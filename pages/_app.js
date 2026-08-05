import '../styles/globals.css'
import { useState, createContext } from 'react'
import en from '../locales/en.json'
import tl from '../locales/tl.json'
import hil from '../locales/hil.json'

export const I18nContext = createContext()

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

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      <Component {...pageProps} />
    </I18nContext.Provider>
  )
}

export default MyApp
