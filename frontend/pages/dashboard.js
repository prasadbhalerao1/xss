import Link from 'next/link';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState('');

  const loadNotes = async () => {
    const res = await fetch(`${API}/notes`);
    const data = await res.json();
    setNotes(Array.isArray(data) ? data : []);
  };

  const onDelete = async (id) => {
    await fetch(`${API}/notes/${id}`, { method: 'DELETE' });
    loadNotes();
  };

  const onSearch = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/search?q=${query}`);
    const data = await res.json();
    setNotes(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <nav>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/create-note">Create Note</Link>
        <Link href="/public-feed">Public Feed</Link>
        <Link href="/profile">Profile</Link>
        <Link href="/admin">Admin</Link>
      </nav>

      <form onSubmit={onSearch}>
        <input
          placeholder="Search notes (vulnerable query)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {notes.map((note) => (
        <div key={note._id} className="note-card">
          <h3>{String(note.title || '')}</h3>
          <div dangerouslySetInnerHTML={{ __html: String(note.content || '') }} />
          <button onClick={() => onDelete(note._id)}>Delete Note</button>
        </div>
      ))}
    </div>
  );
}
