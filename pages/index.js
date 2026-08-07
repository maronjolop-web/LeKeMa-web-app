import Link from 'next/link'
import { useState, useEffect, useContext } from 'react'
import { I18nContext, AuthContext } from './_app'
import CommentThread from '../components/CommentThread'

export default function Home() {
  const { t } = useContext(I18nContext)
  const { user } = useContext(AuthContext)

  const [announcements, setAnnouncements] = useState([])
  const [comments, setComments] = useState([])
  const [newAnn, setNewAnn] = useState('')
  const [commentText, setCommentText] = useState({})

  useEffect(() => {
    setAnnouncements(JSON.parse(localStorage.getItem('le_kema_announcements') || '[]'))
    setComments(JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]'))
  }, [])

  function saveAnnouncements(list) {
    localStorage.setItem('le_kema_announcements', JSON.stringify(list))
    setAnnouncements(list)
  }

  function saveComments(list) {
    localStorage.setItem('le_kema_announcement_comments', JSON.stringify(list))
    setComments(list)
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
    saveAnnouncements(list)
    setNewAnn('')
  }

  function deleteAnnouncement(id) {
    const list = JSON.parse(localStorage.getItem('le_kema_announcements') || '[]').filter(a => a.id !== id)
    saveAnnouncements(list)
    const c = JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]').filter(x => x.announcementId !== id)
    saveComments(c)
  }

  function postComment(annId) {
    const text = (commentText[annId] || '').trim()
    if (!text || !user) return
    const list = JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]')
    list.push({
      id: 'cmt_' + Date.now(),
      announcementId: annId,
      user: user.name,
      email: user.email,
      text,
      replies: [],
      createdAt: Date.now()
    })
    saveComments(list)
    setCommentText({ ...commentText, [annId]: '' })
  }

  function addReply(annId, parentId, text) {
    if (!text || !user) return
    const list = JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]')

    // Recursively insert the reply into the correct comment thread
    function insertReply(comments) {
      return comments.map(c => {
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

    saveComments(insertReply(list))
  }

  function deleteComment(annId, targetId) {
    const list = JSON.parse(localStorage.getItem('le_kema_announcement_comments') || '[]')

    // Recursively remove the comment/reply
    function removeComment(comments) {
      return comments
        .filter(c => c.id !== targetId)
        .map(c => c.replies && c.replies.length
          ? { ...c, replies: removeComment(c.replies) }
          : c)
    }

    saveComments(removeComment(list))
  }

  const isAdmin = user && user.role === 'admin'

  return (
    <main className="page">
      <header className="hero">
        <h1 className="neon">LeKeMa — Learn Kemia</h1>
        <p className="lead">{t('home.tagline')}</p>
        {user && <p className="lead">Welcome, <strong>{user.name}</strong>!</p>}
      </header>

      {/* Admin Announcements */}
      <section className="home-section">
        <h2 className="neon">📢 Admin Announcements</h2>

        {isAdmin && (
          <form onSubmit={postAnnouncement} className="ann-form">
            <textarea
              placeholder="Write an announcement..."
              value={newAnn}
              onChange={e => setNewAnn(e.target.value)}
              rows={2}
            />
            <button className="btn" type="submit">Post Announcement</button>
          </form>
        )}

        {announcements.length === 0 ? (
          <p className="muted">No announcements yet.</p>
        ) : (
          <div className="ann-list">
            {announcements.map(a => (
              <article key={a.id} className="ann-card">
                <div className="ann-header">
                  <strong>{a.author}</strong>
                  <span className="ann-date">{new Date(a.createdAt).toLocaleString()}</span>
                  {isAdmin && (
                    <button className="btn ghost small" onClick={() => deleteAnnouncement(a.id)}>Delete</button>
                  )}
                </div>
                <p className="ann-text">{a.text}</p>

                {/* Threaded Comments */}
                <CommentThread
                  comments={comments.filter(c => c.announcementId === a.id)}
                  announcementId={a.id}
                  currentUser={user}
                  onReply={addReply}
                  canDelete={isAdmin}
                  onDeleteComment={deleteComment}
                />

                {user && (
                  <div className="cmt-form">
                    <input
                      placeholder="Write a comment..."
                      value={commentText[a.id] || ''}
                      onChange={e => setCommentText({ ...commentText, [a.id]: e.target.value })}
                    />
                    <button className="btn small" onClick={() => postComment(a.id)}>Comment</button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Action Buttons */}
      <section className="home-actions">
        <Link href="/classrooms" className="btn action-btn">🏫 Select Classroom</Link>
        <Link href="/members" className="btn orange action-btn">👥 Global Members</Link>
        <Link href="/leaderboard" className="btn action-btn">🏆 Global Leaderboards</Link>
        <Link href="/message-admin" className="btn orange action-btn">💬 Message Admin</Link>
      </section>

      <footer className="footer">
        <Link href="/leaderboard">{t('home.leaderboard')}</Link>
      </footer>
    </main>
  )
}