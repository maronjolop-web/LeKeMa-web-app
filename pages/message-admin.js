import { useState, useContext } from 'react'
import { useRouter } from 'next/router'
import { AuthContext } from './_app'

export default function MessageAdmin() {
  const { user } = useContext(AuthContext)
  const router = useRouter()
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)

  function sendMessage(e) {
    e.preventDefault()
    if (!text.trim()) return
    if (!user) {
      router.push('/login')
      return
    }
    const list = JSON.parse(localStorage.getItem('le_kema_admin_messages') || '[]')
    list.push({
      id: 'msg_' + Date.now(),
      name: user.name,
      email: user.email,
      text,
      createdAt: Date.now()
    })
    localStorage.setItem('le_kema_admin_messages', JSON.stringify(list))
    setText('')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <main className="page">
      <div className="admin-header">
        <h1 className="neon">💬 Message Admin</h1>
        <p className="muted">Send your personal concerns to the LeKeMa admin. They will see your message in their dashboard.</p>
      </div>

      <section className="admin-section" style={{ maxWidth: 600 }}>
        {!user ? (
          <div>
            <p className="muted">You must be signed in to message the admin.</p>
            <button className="btn" onClick={() => router.push('/login')}>Go to Login</button>
          </div>
        ) : (
          <form onSubmit={sendMessage} className="ann-form">
            <div className="msg-from">
              <strong>From:</strong> {user.name} ({user.email})
            </div>
            <textarea
              placeholder="Type your message or concern here..."
              value={text}
              onChange={e => setText(e.target.value)}
              rows={5}
            />
            <button className="btn" type="submit">Send Message</button>
            {sent && <p style={{ color: '#0a7d3e', fontWeight: 600 }}>✓ Message sent to admin!</p>}
          </form>
        )}
      </section>
    </main>
  )
}