'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Session {
  id: string;
  team_name: string;
  team_members: string;
  started_at: string;
  completed_at?: string;
  total_time_seconds?: number;
  status: string;
}

interface EmailRecipient {
  id: string;
  email: string;
  is_active: boolean;
}

export default function AdminDashboard() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [emails, setEmails] = useState<EmailRecipient[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'sessions' | 'emails'>('sessions');
  const router = useRouter();

  useEffect(() => {
    // Check if logged in
    const token = localStorage.getItem('admin_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      const [sessionsRes, emailsRes] = await Promise.all([
        fetch('/api/admin/sessions'),
        fetch('/api/admin/emails'),
      ]);

      const sessionsData = await sessionsRes.json();
      const emailsData = await emailsRes.json();

      setSessions(sessionsData.sessions || []);
      setEmails(emailsData.emails || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSession = async (id: string) => {
    if (!confirm('Are you sure you want to delete this session?')) return;

    try {
      await fetch(`/api/admin/sessions?id=${id}`, { method: 'DELETE' });
      setSessions(sessions.filter(s => s.id !== id));
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  const handleAddEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;

    try {
      const response = await fetch('/api/admin/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newEmail.trim() }),
      });

      if (response.ok) {
        const data = await response.json();
        setEmails([...emails, data.email]);
        setNewEmail('');
      }
    } catch (error) {
      console.error('Error adding email:', error);
    }
  };

  const handleDeleteEmail = async (id: string) => {
    if (!confirm('Are you sure you want to delete this email?')) return;

    try {
      await fetch(`/api/admin/emails?id=${id}`, { method: 'DELETE' });
      setEmails(emails.filter(e => e.id !== id));
    } catch (error) {
      console.error('Error deleting email:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_username');
    router.push('/admin/login');
  };

  const formatTime = (seconds?: number): string => {
    if (!seconds) return '-';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: 'var(--background-darker)' }}
      >
        <p
          className="text-2xl text-yellow"
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          Loading...
        </p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--background-darker)' }}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-yellow/30">
        <div className="flex items-center gap-4">
          <img
            src="/images/microsoft-delltech-logos.png"
            alt="Microsoft and Dell Technologies"
            className="h-6 w-auto"
          />
          <h1
            className="text-2xl tracking-wider text-yellow font-bold"
            style={{ fontFamily: 'var(--font-space-mono)' }}
          >
            ADMIN DASHBOARD
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-yellow/80 hover:text-yellow"
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="px-6 py-4 border-b border-yellow/30">
        <button
          onClick={() => setActiveTab('sessions')}
          className={`mr-6 text-xl ${activeTab === 'sessions' ? 'text-yellow' : 'text-yellow/50'}`}
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          Sessions ({sessions.length})
        </button>
        <button
          onClick={() => setActiveTab('emails')}
          className={`text-xl ${activeTab === 'emails' ? 'text-yellow' : 'text-yellow/50'}`}
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          Email Recipients ({emails.length})
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'sessions' && (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Team Name</th>
                  <th>Team Members</th>
                  <th>Started</th>
                  <th>Completed</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sessions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-yellow/50">
                      No sessions yet
                    </td>
                  </tr>
                ) : (
                  sessions.map((session) => (
                    <tr key={session.id}>
                      <td>{session.team_name}</td>
                      <td className="max-w-xs truncate">{session.team_members}</td>
                      <td>{formatDate(session.started_at)}</td>
                      <td>{formatDate(session.completed_at)}</td>
                      <td>{formatTime(session.total_time_seconds)}</td>
                      <td>
                        <span className={session.status === 'completed' ? 'text-green-400' : 'text-yellow'}>
                          {session.status}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteSession(session.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'emails' && (
          <div>
            {/* Add email form */}
            <form onSubmit={handleAddEmail} className="mb-6 flex gap-4">
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Enter email address"
                className="flex-1 max-w-md bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm focus:border-yellow focus:outline-none"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              />
              <button type="submit" className="btn-yellow px-4 py-2">
                Add Email
              </button>
            </form>

            {/* Email list */}
            <table className="admin-table max-w-2xl">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {emails.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="text-center py-8 text-yellow/50">
                      No email recipients configured
                    </td>
                  </tr>
                ) : (
                  emails.map((email) => (
                    <tr key={email.id}>
                      <td>{email.email}</td>
                      <td>
                        <span className={email.is_active ? 'text-green-400' : 'text-gray-400'}>
                          {email.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteEmail(email.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
