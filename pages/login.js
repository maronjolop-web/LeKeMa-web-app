import { useState, useContext } from 'react'
import { useRouter } from 'next/router'
import { I18nContext } from './_app'

export default function Login(){
  const { t } = useContext(I18nContext)
  const [user, setUser] = useState('')
  const router = useRouter()

  function submit(e){
    e.preventDefault()
    if(!user) return
    localStorage.setItem('le_kema_user', JSON.stringify({ name: user }))
    router.push('/')
  }

  return (
    <main className="page">
      <div className="auth">
        <h2>{t('login.title')}</h2>
        <form onSubmit={submit}>
          <label>{t('login.username')}<input value={user} onChange={e=>setUser(e.target.value)} /></label>
          <button className="btn" type="submit">{t('login.signIn')}</button>
        </form>
      </div>
    </main>
  )
}
