import Link from 'next/link';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function AdminPage() {
  const [data, setData] = useState({ users: [], notes: [] });

  useEffect(() => {
    fetch(`${API}/admin`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  return (
    <div className="container">
      <h1>Admin Panel (Unprotected)</h1>
      <p className="subtitle">This page exposes all records without authentication.</p>
      <nav>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/public-feed">Public Feed</Link>
      </nav>

      <h2>All Users</h2>
      <pre>{JSON.stringify(data.users, null, 2)}</pre>

      <h2>All Notes</h2>
      <pre>{JSON.stringify(data.notes, null, 2)}</pre>
    </div>
  );
}
