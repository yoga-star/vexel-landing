'use client';

import { LogOut } from 'lucide-react';
import { useState } from 'react';

export default function SignOutButton({ className = '' }: { className?: string }) {
  const [loading, setLoading] = useState(false);
  async function onClick() {
    setLoading(true);
    await fetch('/auth/signout', { method: 'POST' });
    window.location.href = '/login';
  }
  return (
    <button onClick={onClick} disabled={loading} className={`btn btn-ghost ${className}`}>
      <LogOut className="w-4 h-4" />
      {loading ? 'Signing out…' : 'Sign out'}
    </button>
  );
}
