import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function CreateNotePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const onCreate = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('userId');

    await fetch(`${API}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, userId, isPublic })
    });

    router.push('/dashboard');
  };

  return (
    <div className="container">
      <h1>Create Note</h1>
      <p className="subtitle">Raw HTML is allowed and rendered unsafely in other views.</p>
      <nav>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/public-feed">Public Feed</Link>
      </nav>

      <form onSubmit={onCreate}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content (raw HTML allowed)"
          rows={8}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
          />
          Public
        </label>

        <button type="submit">Create</button>
      </form>
    </div>
  );
}
