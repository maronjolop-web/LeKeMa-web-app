import { useState, useContext } from 'react'
import { useRouter } from 'next/router'
import { I18nContext } from './_app'

function saveUser(user) {
  const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
  users.push(user)
  localStorage.setItem('le_kema_users', JSON.stringify(users))
}

function hash(p) {
  try { return btoa(p) } catch { return p }
}

export default function Login(){
  const { t } = useContext(I18nContext)
  const router = useRouter()

  const [mode, setMode] = useState('login') // login | create

  // login
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // create
  const [name, setName] = useState('')
  const [role, setRole] = useState('student')
  const [cemail, setCEmail] = useState('')
  const [cpass, setCPass] = useState('')
  const [confirm, setConfirm] = useState('')

  function handleLogin(e){
    e.preventDefault()
    setError('')
    const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
    const u = users.find(u=>u.email === email && u.password === hash(password))
    if(!u) { setError('Invalid email or password'); return }
    localStorage.setItem('le_kema_user', JSON.stringify({ name: u.name, email: u.email, role: u.role }))
    router.push('/')
  }

  function handleCreate(e){
    e.preventDefault()
    setError('')
    if(!name || !cemail || !cpass) { setError('Please fill all fields'); return }
    if(cpass !== confirm) { setError('Passwords do not match'); return }
    const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
    if(users.find(u=>u.email===cemail)) { setError('An account with that email exists'); return }
    const user = { name, email: cemail, role, password: hash(cpass), createdAt: Date.now() }
    saveUser(user)
    localStorage.setItem('le_kema_user', JSON.stringify({ name: user.name, email: user.email, role: user.role }))
    router.push('/')
  }

  return (
    <main className="page">
      <div className="auth">
        <div style={{textAlign:'center',marginBottom:12}}>
          <div style={{fontSize:28,color:'#00b4ff',fontWeight:700}}>LeKeMa</div>
          <div style={{fontSize:12,color:'#9aaec7'}}>Learn Kemia — interactive science lessons</div>
        </div>

        <div className="auth-intro">
          <p>A modern, neon-blue themed learning app for chemistry. Choose to sign in or create a student or teacher account.</p>
        </div>

        <div className="auth-switch">
          <button className={mode==='login' ? 'btn' : 'btn ghost'} onClick={()=>setMode('login')}>Login</button>
          <button className={mode==='create' ? 'btn' : 'btn ghost'} onClick={()=>setMode('create')}>Create account</button>
        </div>

        {error && <div style={{color:'#ffb4b4',marginTop:10}}>{error}</div>}

        {mode==='login' ? (
          <form onSubmit={handleLogin} style={{marginTop:12}}>
            <label style={{display:'block',marginBottom:8}}>Email
              <input value={email} onChange={e=>setEmail(e.target.value)} type="email" />
            </label>
            <label style={{display:'block',marginBottom:8}}>Password
              <input value={password} onChange={e=>setPassword(e.target.value)} type="password" />
            </label>
            <div style={{display:'flex',gap:8}}>
              <button className="btn" type="submit">Sign in</button>
              <button type="button" className="btn ghost" onClick={()=>{ setMode('create'); setError('') }}>Create account</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCreate} style={{marginTop:12}}>
            <label style={{display:'block',marginBottom:8}}>Full name
              <input value={name} onChange={e=>setName(e.target.value)} />
            </label>
            <label style={{display:'block',marginBottom:8}}>Email
              <input value={cemail} onChange={e=>setCEmail(e.target.value)} type="email" />
            </label>
            <label style={{display:'block',marginBottom:8}}>Password
              <input value={cpass} onChange={e=>setCPass(e.target.value)} type="password" />
            </label>
            <label style={{display:'block',marginBottom:8}}>Confirm Password
              <input value={confirm} onChange={e=>setConfirm(e.target.value)} type="password" />
            </label>
            <label style={{display:'block',marginBottom:8}}>Account type
              <select value={role} onChange={e=>setRole(e.target.value)}>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </label>
            <div style={{display:'flex',gap:8}}>
              <button className="btn" type="submit">Create account</button>
              <button type="button" className="btn ghost" onClick={()=>{ setMode('login'); setError('') }}>Back to login</button>
            </div>
          </form>
        )}

        <hr style={{margin:'16px 0',borderColor:'rgba(255,255,255,0.04)'}} />

        <div className="legal" style={{fontSize:12,color:'var(--muted)'}}>
          <p><strong>Terms & Privacy:</strong> By using LeKeMa you agree to our terms and privacy policy.</p>
          <p>Copyright © LeKeMa creators: Levron James Bacalanco, Keeen Role Barcebal, and Maron Jolo Ponsaran.</p>
        </div>
      </div>
    </main>
  )
}
