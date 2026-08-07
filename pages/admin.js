import { useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
import { AuthContext } from './_app'
import CommentThread from '../components/CommentThread'

export default function Admin() {
  const { user, hydrated } = useContext(AuthContext)
  const router = useRouter()

  const [tab, setTab] = useState('users')
  const [users, setUsers] = useState([])
  const [classrooms, setClassrooms] = useState([])
  const [announcements, setAnnouncements] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [messages, setMessages] = useState([])
  const [comments, setComments] = useState([])
  const [newAnn, setNewAnn] = useState('')
  const [editUser, setEditUser] = useState(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editRole, setEditRole] = useState('')
  const [editPass, setEditPass] = useState('')

  useEffect(() => {
    if (!hydrated) return
    if (!user || user.role !== 'admin') {
      router.push('/login')
      return
    }
    loadData()
  }, [user, hydrated])

  function loadData() {
    setUsers(JSON.parse(localStorage.getItem('le_kema_users') || '[]'))
    setClassrooms(JSON.parse(localStorage.getItem('le_kema_classrooms') || '[]'))
    setAnnouncements(JSON.parse(localStorage.getItem('le_kema_announcements') || '[]'))
    setLeaderboard(JSON.parse(localStorage.getItem('le_kema_leaderboard') || '[]'))
    setMessages(JSON.parse(localStorage.getItem('le_kema_admin_messages') || '[]'))
    setComments(JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]'))
  }

  function saveUsers(list) {
    localStorage.setItem('le_kema_users', JSON.stringify(list))
    setUsers(list)
  }

  function removeUser(email) {
    if (!confirm(`Remove user ${email}? This cannot be undone.`)) return
    const list = users.filter(u => u.email !== email)
    saveUsers(list)
    // Also remove from classrooms
    const cls = classrooms.map(c => ({
      ...c,
      members: c.members.filter(m => m.email !== email)
    }))
    localStorage.setItem('le_kema_classrooms', JSON.stringify(cls))
    setClassrooms(cls)
  }

  function startEdit(u) {
    setEditUser(u)
    setEditName(u.name)
    setEditEmail(u.email)
    setEditRole(u.role)
    setEditPass(atob(u.password))
  }

  function saveEdit(e) {
    e.preventDefault()
    if (!editUser) return
    const list = users.map(u => {
      if (u.email === editUser.email) {
        return { ...u, name: editName, email: editEmail, role: editRole, password: btoa(editPass) }
      }
      return u
    })
    saveUsers(list)
    setEditUser(null)
  }

  function postAnnouncement(e) {
    e.preventDefault()
    if (!newAnn.trim()) return
    const list = JSON.parse(localStorage.getItem('le_kema_announcements') || '[]')
    list.unshift({
      id: 'ann_' + Date.now(),
      text: newAnn,
      author: user?.name || 'Admin',
      authorEmail: user?.email || 'admin',
      createdAt: Date.now()
    })
    localStorage.setItem('le_kema_announcements', JSON.stringify(list))
    setAnnouncements(list)
    setNewAnn('')
  }

  function deleteAnnouncement(id) {
    const list = announcements.filter(a => a.id !== id)
    localStorage.setItem('le_kema_announcements', JSON.stringify(list))
    setAnnouncements(list)
    const c = comments.filter(x => x.announcementId !== id)
    localStorage.setItem('le_kema_announcement_comments', JSON.stringify(c))
    setComments(c)
  }

  function addReply(annId, parentId, text) {
    if (!text || !user) return
    const list = JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]')

    // Recursively insert the reply into the correct comment thread
    function insertReply(commentList) {
      return commentList.map(c => {
        if (c.id === parentId) {
          return { ...c, replies: [...(c.replies || []), {
            id: 'cmt_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
            announcementId: annId,
            user: user.name,
            email: user.email,
            text,
            replies: [],
            createdAt: Date.now()
          }] }
        }
        if (c.replies && c.replies.length) {
          return { ...c, replies: insertReply(c.replies) }
        }
        return c
      })
    }

    const updated = insertReply(list)
    localStorage.setItem('le_kema_announcement_comments', JSON.stringify(updated))
    setComments(updated)
  }

  function deleteComment(annId, targetId) {
    const list = JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]')

    // Recursively remove the comment/reply
    function removeComment(commentList) {
      return commentList
        .filter(c => c.id !== targetId)
        .map(c => c.replies && c.replies.length
          ? { ...c, replies: removeComment(c.replies) }
          : c)
    }

    const updated = removeComment(list)
    localStorage.setItem('le_kema_announcement_comments', JSON.stringify(updated))
    setComments(updated)
  }

  function deleteClassroom(id) {
    if (!confirm('Delete this classroom?')) return
    const list = classrooms.filter(c => c.id !== id)
    localStorage.setItem('le_kema_classrooms', JSON.stringify(list))
    setClassrooms(list)
  }

  function deleteMessage(id) {
    const list = messages.filter(m => m.id !== id)
    localStorage.setItem('le_kema_admin_messages', JSON.stringify(list))
    setMessages(list)
  }

  function resetLeaderboard() {
    if (!confirm('Reset the entire leaderboard?')) return
    localStorage.setItem('le_kema_leaderboard', '[]')
    setLeaderboard([])
  }

  if (!user || user.role !== 'admin') {
    return <main className="page"><p>Redirecting to login...</p></main>
  }

  return (
    <main className="page">
      <div className="admin-header">
        <h1 className="neon">🛡️ Admin Dashboard</h1>
        <p className="muted">Welcome, {user.name} — you have full control over LeKeMa.</p>
      </div>

      <div className="admin-tabs">
        <button className={tab === 'users' ? 'btn' : 'btn ghost'} onClick={() => setTab('users')}>👥 Users</button>
        <button className={tab === 'classrooms' ? 'btn' : 'btn ghost'} onClick={() => setTab('classrooms')}>🏫 Classrooms</button>
        <button className={tab === 'announcements' ? 'btn' : 'btn ghost'} onClick={() => setTab('announcements')}>📢 Announcements</button>
        <button className={tab === 'leaderboard' ? 'btn' : 'btn ghost'} onClick={() => setTab('leaderboard')}>🏆 Leaderboard</button>
        <button className={tab === 'messages' ? 'btn' : 'btn ghost'} onClick={() => setTab('messages')}>💬 Messages ({messages.length})</button>
      </div>

      {/* USERS TAB */}
      {tab === 'users' && (
        <section className="admin-section">
          <h3>All Users & Login Details</h3>
          <p className="muted small">You can see every user's name, email, and password. You can edit or remove any user including teachers.</p>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Password</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.email}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><code>{atob(u.password)}</code></td>
                    <td><span className="badge">{u.role}</span></td>
                    <td>
                      <button className="btn small" onClick={() => startEdit(u)}>Edit</button>
                      <button className="btn orange small" onClick={() => removeUser(u.email)}>Remove</button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr><td colSpan="5" className="muted">No users yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {editUser && (
            <div className="admin-edit">
              <h4>Edit User: {editUser.name}</h4>
              <form onSubmit={saveEdit} className="edit-form">
                <input placeholder="Name" value={editName} onChange={e => setEditName(e.target.value)} />
                <input placeholder="Email" value={editEmail} onChange={e => setEditEmail(e.target.value)} />
                <input placeholder="Password" value={editPass} onChange={e => setEditPass(e.target.value)} />
                <select value={editRole} onChange={e => setEditRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Admin</option>
                </select>
                <button className="btn" type="submit">Save</button>
                <button className="btn ghost" type="button" onClick={() => setEditUser(null)}>Cancel</button>
              </form>
            </div>
          )}
        </section>
      )}

      {/* CLASSROOMS TAB */}
      {tab === 'classrooms' && (
        <section className="admin-section">
          <h3>All Classrooms</h3>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>PIN</th>
                  <th>Teacher</th>
                  <th>Members</th>
                  <th>Lessons</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {classrooms.map(c => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td><code>{c.pin}</code></td>
                    <td>{c.teacher}</td>
                    <td>{c.members.length}</td>
                    <td>{c.lessons.length}</td>
                    <td>
                      <a href={`/classrooms/${c.id}`} className="btn small">View</a>
                      <button className="btn orange small" onClick={() => deleteClassroom(c.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {classrooms.length === 0 && (
                  <tr><td colSpan="6" className="muted">No classrooms yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ANNOUNCEMENTS TAB */}
      {tab === 'announcements' && (
        <section className="admin-section">
          <h3>Manage Announcements</h3>
          <form onSubmit={postAnnouncement} className="ann-form">
            <textarea
              placeholder="Write an announcement..."
              value={newAnn}
              onChange={e => setNewAnn(e.target.value)}
              rows={2}
            />
            <button className="btn" type="submit">Post Announcement</button>
          </form>
          <div className="ann-list">
            {announcements.map(a => (
              <article key={a.id} className="ann-card">
                <div className="ann-header">
                  <strong>{a.author}</strong>
                  <span className="ann-date">{new Date(a.createdAt).toLocaleString()}</span>
                  <button className="btn orange small" onClick={() => deleteAnnouncement(a.id)}>Delete</button>
                </div>
                <p className="ann-text">{a.text}</p>

                {/* Threaded Comments */}
                <CommentThread
                  comments={comments.filter(c => c.announcementId === a.id)}
                  announcementId={a.id}
                  currentUser={user}
                  onReply={addReply}
                  canDelete={true}
                  onDeleteComment={deleteComment}
                />
              </article>
            ))}
            {announcements.length === 0 && <p className="muted">No announcements yet.</p>}
          </div>
        </section>
      )}

      {/* LEADERBOARD TAB */}
      {tab === 'leaderboard' && (
        <section className="admin-section">
          <h3>Global Leaderboard</h3>
          <button className="btn orange" onClick={resetLeaderboard}>Reset Leaderboard</button>
          <ol className="leaderboard">
            {leaderboard.sort((a, b) => b.score - a.score).map((p, i) => (
              <li key={i}>{p.name} — {p.score} pts</li>
            ))}
            {leaderboard.length === 0 && <li className="muted">No scores yet.</li>}
          </ol>
        </section>
      )}

      {/* MESSAGES TAB */}
      {tab === 'messages' && (
        <section className="admin-section">
          <h3>Messages from Users</h3>
          <p className="muted small">Users can message you for personal concerns via the "Message Admin" page.</p>
          <div className="msg-list">
            {messages.map(m => (
              <div key={m.id} className="msg-card">
                <div className="ann-header">
                  <strong>{m.name}</strong>
                  <span className="ann-date">{new Date(m.createdAt).toLocaleString()}</span>
                  <button className="btn orange small" onClick={() => deleteMessage(m.id)}>Delete</button>
                </div>
                <p className="ann-text">{m.text}</p>
              </div>
            ))}
            {messages.length === 0 && <p className="muted">No messages yet.</p>}
          </div>
        </section>
      )}
    </main>
  )
}