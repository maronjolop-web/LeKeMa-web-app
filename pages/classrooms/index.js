import { useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
import { AuthContext } from '../_app'

function genPin(){
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  let out = ''
  for(let i=0;i<5;i++) out += chars[Math.floor(Math.random()*chars.length)]
  return out
}

export default function Classrooms(){
  const { user } = useContext(AuthContext)
  const router = useRouter()
  const [list, setList] = useState([])
  const [pin, setPin] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  useEffect(()=>{
    setList(JSON.parse(localStorage.getItem('le_kema_classrooms') || '[]'))
  },[])

  function save(list){ localStorage.setItem('le_kema_classrooms', JSON.stringify(list)); setList(list) }

  function handleCreate(e){
    e.preventDefault(); setError('')
    if(!user || user.role !== 'teacher') { setError('Only teachers can create classrooms'); return }
    if(!name) { setError('Name required'); return }
    const classrooms = JSON.parse(localStorage.getItem('le_kema_classrooms') || '[]')
    const pin = genPin()
    const id = 'c_' + Date.now()
    const classroom = { id, name, pin, teacher: user.email, members: [], lessons: [], quizzes: [], announcements: [], createdAt: Date.now() }
    classrooms.push(classroom)
    save(classrooms)
    router.push(`/classrooms/${id}`)
  }

  function handleJoin(e){
    e.preventDefault(); setError('')
    const classrooms = JSON.parse(localStorage.getItem('le_kema_classrooms') || '[]')
    const found = classrooms.find(c=>c.pin === pin)
    if(!found) { setError('Invalid PIN'); return }
    const curUser = JSON.parse(localStorage.getItem('le_kema_user') || 'null')
    if(!curUser) { setError('You must be signed in to join'); return }
    if(found.members.find(m=>m.email === curUser.email)) { router.push(`/classrooms/${found.id}`); return }
    found.members.push({ name: curUser.name, email: curUser.email, role: curUser.role })
    localStorage.setItem('le_kema_classrooms', JSON.stringify(classrooms))
    router.push(`/classrooms/${found.id}`)
  }

  return (
    <main className="page">
      <h2 className="neon">Classrooms</h2>
      <section style={{maxWidth:900}}>
        <div style={{display:'flex',gap:12}}>
          <div style={{flex:1}}>
            <h3>Join with PIN</h3>
            <form onSubmit={handleJoin}>
              <input value={pin} onChange={e=>setPin(e.target.value.toUpperCase())} placeholder="Enter 5-char PIN" />
              <button className="btn" type="submit">Join</button>
            </form>
          </div>
          <div style={{flex:1}}>
            <h3>Create classroom (teachers)</h3>
            <form onSubmit={handleCreate}>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Classroom name" />
              <button className="btn" type="submit">Create</button>
            </form>
          </div>
        </div>

        {error && <div style={{color:'#c0392b',marginTop:8}}>{error}</div>}

        <hr style={{margin:'12px 0'}} />
        <h3>Available classrooms</h3>
        <ul>
          {list.map(c=> (
            <li key={c.id}><a href={`/classrooms/${c.id}`}>{c.name}</a> — PIN: {c.pin} — Teacher: {c.teacher}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
