import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE;

export default function RegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const onRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    const res = await fetch(`${API}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.message || 'Registration failed');
      return;
    }

    setMessage('Registered successfully. Redirecting to login...');
    setTimeout(() => router.push('/'), 1000);
  };

  return (
    <div className="container">
      <h1>Register</h1>
      <p className="subtitle">Create an account with intentionally weak security settings.</p>
      <nav>
        <Link href="/">Login</Link>
        <Link href="/register">Register</Link>
      </nav>

      <form onSubmit={onRegister}>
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
        <button type="submit">Register</button>
      </form>

      {message ? <p className="success">{message}</p> : null}
    </div>
  );
}
