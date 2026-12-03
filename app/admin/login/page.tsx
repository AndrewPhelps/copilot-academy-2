'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Store token in localStorage
        localStorage.setItem('admin_token', data.token);
        localStorage.setItem('admin_username', data.username);
        router.push('/admin');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--background-darker)' }}
    >
      <div className="w-full max-w-md px-6">
        <div className="text-center mb-8">
          <img
            src="/images/microsoft-delltech-logos.png"
            alt="Microsoft and Dell Technologies"
            className="h-8 w-auto mx-auto mb-6"
          />
          <h1
            className="text-4xl tracking-wider text-yellow font-bold"
            style={{ fontFamily: 'var(--font-space-mono)' }}
          >
            ADMIN LOGIN
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-2 mb-4 text-center text-sm">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label
              className="block text-yellow text-xl mb-2"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm focus:border-yellow focus:outline-none"
              style={{ fontFamily: 'var(--font-space-mono)' }}
              required
            />
          </div>

          <div className="mb-6">
            <label
              className="block text-yellow text-xl mb-2"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm focus:border-yellow focus:outline-none"
              style={{ fontFamily: 'var(--font-space-mono)' }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-yellow w-full py-3"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
