import { useRouter } from 'next/router'
import { useEffect, useState, useContext, useRef } from 'react'
import { AuthContext } from '../_app'

function findClass(id){
  const list = JSON.parse(localStorage.getItem('le_kema_classrooms') || '[]')
  return list.find(c=>c.id===id)
}

function saveClass(cls){
  const list = JSON.parse(localStorage.getItem('le_kema_classrooms') || '[]')
  const idx = list.findIndex(c=>c.id===cls.id)
  if(idx>=0) list[idx] = cls
  else list.push(cls)
  localStorage.setItem('le_kema_classrooms', JSON.stringify(list))
}

export default function Classroom(){
  const router = useRouter(); const { id } = router.query
  const { user } = useContext(AuthContext)
  const [cls, setCls] = useState(null)
  const [tab, setTab] = useState('lessons')
  const [newLink, setNewLink] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [message, setMessage] = useState('')
  const [chat, setChat] = useState([])
  const chatRef = useRef()

  useEffect(()=>{
    if(!id) return
    const found = findClass(id)
    setCls(found)
    setChat(JSON.parse(localStorage.getItem(`chat_${id}`) || '[]'))
  },[id])

  function addLesson(){
    if(!newLink || !newTitle) return
    cls.lessons.push({ id: 'l_'+Date.now(), title:newTitle, url:newLink })
    saveClass(cls); setCls({...cls}); setNewLink(''); setNewTitle('')
  }

  function postAnnouncement(text){
    if(!text) return
    cls.announcements.unshift({ id:'a_'+Date.now(), text, author: user?.email || 'admin', createdAt:Date.now() })
    saveClass(cls); setCls({...cls})
  }

  function sendChat(){
    if(!message || !user) return
    const c = { id:'m_'+Date.now(), user:user.name, email:user.email, text:message, at:Date.now() }
    const list = JSON.parse(localStorage.getItem(`chat_${id}`) || '[]')
    list.push(c); localStorage.setItem(`chat_${id}`, JSON.stringify(list)); setChat(list); setMessage('')
  }

  if(!cls) return <main className="page"><p>Loading...</p></main>

  const isTeacher = user && user.email === cls.teacher

  return (
    <main className="page">
      <h2 className="neon">{cls.name}</h2>
      <div style={{display:'flex',gap:12}}>
        <aside style={{width:220}}>
          <nav style={{display:'flex',flexDirection:'column',gap:6}}>
            <button className={tab==='lessons'?'btn':'btn ghost'} onClick={()=>setTab('lessons')}>Lessons</button>
            <button className={tab==='quizzes'?'btn':'btn ghost'} onClick={()=>setTab('quizzes')}>Quizzes</button>
            <button className={tab==='members'?'btn':'btn ghost'} onClick={()=>setTab('members')}>Members</button>
            <button className={tab==='announcements'?'btn':'btn ghost'} onClick={()=>setTab('announcements')}>Announcements</button>
            <button className={tab==='chat'?'btn':'btn ghost'} onClick={()=>setTab('chat')}>Chat</button>
            <button className={tab==='leaderboard'?'btn':'btn ghost'} onClick={()=>setTab('leaderboard')}>Leaderboard</button>
          </nav>
        </aside>

        <section style={{flex:1}}>
          {tab==='lessons' && (
            <div>
              <h3>Lessons</h3>
              {cls.lessons.map(l=> (
                <div key={l.id} style={{marginBottom:8}}>
                  <strong>{l.title}</strong>
                  <div style={{marginTop:6}}>
                    <a href={l.url} target="_blank" rel="noreferrer">Open video</a>
                  </div>
                </div>
              ))}
              {isTeacher && (
                <div style={{marginTop:12}}>
                  <h4>Add lesson (YouTube link)</h4>
                  <input placeholder="Title" value={newTitle} onChange={e=>setNewTitle(e.target.value)} />
                  <input placeholder="YouTube URL" value={newLink} onChange={e=>setNewLink(e.target.value)} />
                  <button className="btn" onClick={addLesson}>Add</button>
                </div>
              )}
            </div>
          )}

          {tab==='announcements' && (
            <div>
              <h3>Announcements</h3>
              {isTeacher && (
                <div>
                  <textarea placeholder="New announcement" id="ann_text"></textarea>
                  <button className="btn" onClick={()=>{ const t=document.getElementById('ann_text').value; postAnnouncement(t); document.getElementById('ann_text').value=''; }}>Post</button>
                </div>
              )}
              <ul>
                {cls.announcements.map(a=> <li key={a.id}><strong>{a.author}</strong>: {a.text}</li>)}
              </ul>
            </div>
          )}

          {tab==='members' && (
            <div>
              <h3>Members</h3>
              <ul>
                {cls.members.map(m=> <li key={m.email}>{m.name} — {m.role} {isTeacher && (<button className="btn ghost" onClick={()=>{ cls.members = cls.members.filter(x=>x.email!==m.email); saveClass(cls); setCls({...cls}) }}>Remove</button>)}</li>)}
              </ul>
              <p>Class PIN: <strong>{cls.pin}</strong></p>
            </div>
          )}

          {tab==='chat' && (
            <div>
              <h3>Chat</h3>
              <div style={{maxHeight:300,overflow:'auto',background:'#f8fcff',border:'1px solid rgba(26,26,46,0.1)',padding:8,borderRadius:8}}>
                {chat.map(m=> <div key={m.id}><strong>{m.user}</strong>: {m.text}</div>)}
              </div>
              <div style={{marginTop:8}}>
                <input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Message" ref={chatRef} />
                <button className="btn" onClick={sendChat}>Send</button>
              </div>
            </div>
          )}

          {tab==='leaderboard' && (
            <div>
              <h3>Leaderboard (class)</h3>
              <ol>
                { (JSON.parse(localStorage.getItem('le_kema_leaderboard')||'[]').filter(x=>x.classId===cls.id).sort((a,b)=>b.score-a.score) || []).map((p,i)=> <li key={i}>{p.name} — {p.score}</li>)}
              </ol>
            </div>
          )}

          {tab==='quizzes' && (
            <div>
              <h3>Quizzes</h3>
              <p>Quizzes feature coming — teacher can add quizzes; students take quizzes to earn points.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
