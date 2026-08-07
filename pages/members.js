import { useEffect, useState, useContext } from 'react'
import { AuthContext } from './_app'

export default function Members() {
  const { user } = useContext(AuthContext)
  const [members, setMembers] = useState([])

  useEffect(() => {
    setMembers(JSON.parse(localStorage.getItem('le_kema_users') || '[]'))
  }, [])

  const isAdmin = user && user.role === 'admin'

  function removeMember(email) {
    const list = JSON.parse(localStorage.getItem('le_kema_users') || '[]').filter(u => u.email !== email)
    localStorage.setItem('le_kema_users', JSON.stringify(list))
    setMembers(list)
  }

  return (
    <main className="page">
      <h2 className="neon">👥 Global Members</h2>
      <section style={{ maxWidth: 700 }}>
        {members.length === 0 ? (
          <p className="muted">No members yet.</p>
        ) : (
          <ul className="member-list">
            {members.map(m => (
              <li key={m.email} className="member-card">
                <div>
                  <strong>{m.name}</strong>
                  <span className="badge">{m.role}</span>
                </div>
                <span className="muted small">{m.email}</span>
                {isAdmin && m.role !== 'admin' && (
                  <button className="btn ghost small" onClick={() => removeMember(m.email)}>Remove</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}