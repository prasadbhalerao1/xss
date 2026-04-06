import Link from 'next/link';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const username = localStorage.getItem('username') || '';

    fetch(`${API}/profile/${username}`)
      .then((res) => res.json())
      .then((data) => setProfile(data));
  }, []);

  return (
    <div className="container">
      <h1>Profile</h1>
      <p className="subtitle">Profile and notes are fetched without strong access checks.</p>
      <nav>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/public-feed">Public Feed</Link>
      </nav>

      <p>Username: {String(profile?.user?.username || '')}</p>

      <h3>Your Notes</h3>
      {(profile?.notes || []).map((note) => (
        <div key={note._id} className="note-card">
          <h4>{String(note.title || '')}</h4>
          <div
            className="note-content"
            dangerouslySetInnerHTML={{ __html: String(note.content || '') }}
          />
        </div>
      ))}
    </div>
  );
}
