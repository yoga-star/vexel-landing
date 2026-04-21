'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus, X, Loader2, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { fmtDate } from '@/lib/portal/utils';
import type { Workspace, WorkspaceMember } from '@/lib/portal/types';

export default function MembersManager({
  workspace,
  initialMembers,
}: {
  workspace: Workspace;
  initialMembers: WorkspaceMember[];
}) {
  const router = useRouter();
  const [members, setMembers] = useState(initialMembers);
  const [newEmail, setNewEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function add(e: FormEvent) {
    e.preventDefault();
    const email = newEmail.trim().toLowerCase();
    if (!email.includes('@')) {
      toast.error('Invalid email');
      return;
    }
    if (members.some((m) => m.email.toLowerCase() === email)) {
      toast.error('Already a member');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/portal/workspaces/${workspace.slug}/members`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Failed');
      const { member } = await res.json();
      setMembers([...members, member]);
      setNewEmail('');
      toast.success('Member added');
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    } finally {
      setLoading(false);
    }
  }

  async function remove(id: string, email: string) {
    if (!confirm(`Remove ${email}?`)) return;
    try {
      const res = await fetch(`/api/portal/workspaces/${workspace.slug}/members?id=${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed');
      setMembers(members.filter((m) => m.id !== id));
      toast.success('Removed');
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={add} className="glass p-5 flex gap-2">
        <div className="relative flex-1">
          <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="email"
            required
            className="input pl-10"
            placeholder="client@theircompany.com"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            disabled={loading}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
          Add
        </button>
      </form>

      {members.length === 0 ? (
        <div className="glass p-8 text-center text-sm text-neutral-400">
          No members yet. Add the first one above.
        </div>
      ) : (
        <div className="glass divide-y divide-white/5">
          {members.map((m) => (
            <div key={m.id} className="p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold">
                {m.email.slice(0, 1).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{m.email}</p>
                <p className="text-[11px] text-neutral-500 mono">
                  {m.role} · invited {fmtDate(m.invited_at)}
                </p>
              </div>
              <button
                onClick={() => remove(m.id, m.email)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                aria-label={`Remove ${m.email}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
