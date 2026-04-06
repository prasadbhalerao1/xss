import Link from 'next/link';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function PublicFeedPage() {
  const [notes, setNotes] = useState([]);
  const [commentInputs, setCommentInputs] = useState({});

  const loadFeed = async () => {
    const res = await fetch(`${API}/public-notes`);
    const data = await res.json();
    setNotes(Array.isArray(data) ? data : []);
  };

  const postComment = async (noteId) => {
    const body = commentInputs[noteId] || '';

    await fetch(`${API}/notes/${noteId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body })
    });

    setCommentInputs((prev) => ({ ...prev, [noteId]: '' }));
    loadFeed();
  };

  useEffect(() => {
    loadFeed();
  }, []);

  return (
    <div className="container">
      <h1>Public Feed</h1>
      <p className="subtitle">Public notes and comments render raw HTML content.</p>
      <nav>
        <Link href="/">Login</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/create-note">Create Note</Link>
      </nav>

      {notes.length === 0 ? <p className="muted">No public notes yet.</p> : null}

      {notes.map((note) => (
        <div key={note._id} className="note-card">
          <h3>{String(note.title || '')}</h3>
          <div
            className="note-content"
            dangerouslySetInnerHTML={{ __html: String(note.content || '') }}
          />

          <h4>Comments</h4>
          {(note.comments || []).map((comment, i) => (
            <div
              key={i}
              className="note-content"
              dangerouslySetInnerHTML={{ __html: String(comment.body || '') }}
            />
          ))}

          <textarea
            rows={3}
            placeholder="Leave a comment (HTML allowed)"
            value={commentInputs[note._id] || ''}
            onChange={(e) =>
              setCommentInputs((prev) => ({
                ...prev,
                [note._id]: e.target.value
              }))
            }
          />
          <button onClick={() => postComment(note._id)}>Add Comment</button>
        </div>
      ))}
    </div>
  );
}
