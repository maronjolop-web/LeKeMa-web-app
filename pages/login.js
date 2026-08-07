import { useState, useContext } from 'react'
import { useRouter } from 'next/router'
import { AuthContext } from './_app'

function saveUser(user) {
  const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
  users.push(user)
  localStorage.setItem('le_kema_users', JSON.stringify(users))
}

function hash(p) {
  try { return btoa(p) } catch { return p }
}

export default function Login(){
  const { login } = useContext(AuthContext)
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

  const ADMIN_EMAIL = 'LeKeMa@gmail.com'
  const ADMIN_PASS = 'LeKeMa2026'

  function handleLogin(e){
    e.preventDefault()
    setError('')

    // Admin hardcoded login (case-insensitive email)
    if(email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASS){
      const admin = { name: 'LeKeMa Admin', email: ADMIN_EMAIL, role: 'admin' }
      login(admin)
      router.push('/admin')
      return
    }

    const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
    const u = users.find(u=>u.email.toLowerCase() === email.trim().toLowerCase() && u.password === hash(password))
    if(!u) { setError('Invalid email or password'); return }
    login({ name: u.name, email: u.email, role: u.role })
    router.push('/')
  }

  function handleCreate(e){
    e.preventDefault()
    setError('')
    if(!name || !cemail || !cpass) { setError('Please fill all fields'); return }
    if(cpass !== confirm) { setError('Passwords do not match'); return }
    const users = JSON.parse(localStorage.getItem('le_kema_users') || '[]')
    if(users.find(u=>u.email.toLowerCase()===cemail.toLowerCase())) { setError('An account with that email exists'); return }
    const user = { name, email: cemail, role, password: hash(cpass), createdAt: Date.now() }
    saveUser(user)
    login({ name: user.name, email: user.email, role: user.role })
    router.push('/')
  }

  return (
    <main className="page">
      <div className="auth">
        <div style={{textAlign:'center',marginBottom:12}}>
          <div style={{fontSize:28,color:'#0a7d3e',fontWeight:700}}>LeKeMa</div>
          <div style={{fontSize:12,color:'#5a7a99'}}>Learn Kemia — interactive science lessons</div>
        </div>

        {error && <div style={{color:'#c0392b',marginTop:10,fontSize:14}}>{error}</div>}

        {mode==='login' ? (
          <>
            <form onSubmit={handleLogin} style={{marginTop:12}}>
              <label style={{display:'block',marginBottom:8}}>Email
                <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@email.com" />
              </label>
              <label style={{display:'block',marginBottom:8}}>Password
                <input value={password} onChange={e=>setPassword(e.target.value)} type="password" />
              </label>
              <button className="btn" type="submit" style={{width:'100%',marginTop:8}}>Login</button>
            </form>
            <p className="auth-switch-text">
              If you don't have an account, please <a href="#" onClick={e=>{e.preventDefault(); setMode('create'); setError('')}}>sign up</a>
            </p>
          </>
        ) : (
          <>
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
              <button className="btn" type="submit" style={{width:'100%',marginTop:8}}>Create Account</button>
            </form>
            <p className="auth-switch-text">
              Already have an account? <a href="#" onClick={e=>{e.preventDefault(); setMode('login'); setError('')}}>Login</a>
            </p>
          </>
        )}

        <hr style={{margin:'16px 0',borderColor:'var(--border)'}} />

        <div className="legal" style={{fontSize:12,color:'var(--muted)'}}>
          <p><strong>Terms & Privacy:</strong> By using LeKeMa you agree to our terms and privacy policy.</p>
          <p>Copyright © LeKeMa creators: Levron James Bacalanco, Keeen Role Barcebal, and Maron Jolo Ponsaran.</p>
        </div>
      </div>
    </main>
  )
}