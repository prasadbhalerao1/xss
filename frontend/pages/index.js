import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const onLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.message || 'Login failed');
      return;
    }

    localStorage.setItem('token', data.token || '');
    localStorage.setItem('username', String(data.user?.username || username));
    localStorage.setItem('userId', data.user?._id || '');

    router.push('/dashboard');
  };

  return (
    <div className="container">
      <h1>Vulnerable Notes App</h1>
      <p className="subtitle">Intentionally insecure demo app for local security practice.</p>
      <nav>
        <Link href="/">Login</Link>
        <Link href="/register">Register</Link>
        <Link href="/public-feed">Public Feed</Link>
      </nav>

      <form onSubmit={onLogin}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>

      {message ? <p className="error">{message}</p> : null}
    </div>
  );
}
