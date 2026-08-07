import { useState } from 'react'

function CommentItem({ comment, announcementId, currentUser, onReply, canDelete, onDeleteComment, depth = 0 }) {
  const [replying, setReplying] = useState(false)
  const [replyText, setReplyText] = useState('')

  const replies = comment.replies || []

  function submitReply() {
    const text = replyText.trim()
    if (!text || !currentUser) return
    onReply(announcementId, comment.id, text)
    setReplyText('')
    setReplying(false)
  }

  return (
    <div
      className="cmt-item"
      style={{
        marginLeft: depth > 0 ? 24 : 0,
        borderLeft: depth > 0 ? '2px solid rgba(46,204,113,0.25)' : undefined,
        paddingLeft: depth > 0 ? 12 : 0,
        marginTop: depth > 0 ? 8 : 0
      }}
    >
      <div className="cmt">
        <div className="cmt-head">
          <strong>{comment.user}</strong>
          {comment.email === 'LeKeMa@gmail.com' && <span className="badge admin-badge">Admin</span>}
          <span className="ann-date">{new Date(comment.createdAt).toLocaleString()}</span>
        </div>
        <div className="cmt-text">{comment.text}</div>
        <div className="cmt-actions">
          {currentUser && (
            <button className="btn ghost small" onClick={() => setReplying(!replying)}>
              {replying ? 'Cancel' : 'Reply'}
            </button>
          )}
          {canDelete && (
            <button className="btn orange small" onClick={() => onDeleteComment(announcementId, comment.id)}>
              Delete
            </button>
          )}
        </div>
      </div>

      {replying && (
        <div className="cmt-form">
          <input
            placeholder={`Reply to ${comment.user}...`}
            value={replyText}
            onChange={e => setReplyText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') submitReply() }}
            autoFocus
          />
          <button className="btn small" onClick={submitReply}>Reply</button>
        </div>
      )}

      {replies.length > 0 && (
        <div>
          {replies.map(r => (
            <CommentItem
              key={r.id}
              comment={r}
              announcementId={announcementId}
              currentUser={currentUser}
              onReply={onReply}
              canDelete={canDelete}
              onDeleteComment={onDeleteComment}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function CommentThread({ comments, announcementId, currentUser, onReply, canDelete, onDeleteComment }) {
  return (
    <div className="cmt-list">
      {comments.map(c => (
        <CommentItem
          key={c.id}
          comment={c}
          announcementId={announcementId}
          currentUser={currentUser}
          onReply={onReply}
          canDelete={canDelete}
          onDeleteComment={onDeleteComment}
        />
      ))}
      {comments.length === 0 && <p className="muted small">No comments yet.</p>}
    </div>
  )
}