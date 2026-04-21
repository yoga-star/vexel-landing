'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { UrgentRequest, RequestStatus } from '@/lib/portal/types';

export default function AdminRequestActions({
  request,
  workspaceSlug,
}: {
  request: UrgentRequest;
  workspaceSlug: string;
}) {
  const router = useRouter();
  const [notes, setNotes] = useState(request.admin_notes || '');
  const [status, setStatus] = useState<RequestStatus>(request.status);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      const res = await fetch(`/api/portal/requests/${request.id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status, admin_notes: notes || null }),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success('Updated — client notified');
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!confirm('Delete this request?')) return;
    try {
      const res = await fetch(`/api/portal/requests/${request.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed');
      toast.success('Deleted');
      router.push(`/portal/${workspaceSlug}/requests`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    }
  }

  return (
    <div className="glass p-6 space-y-4">
      <div>
        <label className="label mb-2 block">Status</label>
        <div className="flex gap-2">
          {(['new', 'in_progress', 'done'] as RequestStatus[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`btn ${status === s ? 'btn-primary' : 'btn-ghost'} capitalize`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="label mb-2 block">Internal notes (visible to client only if you paste into an email)</label>
        <textarea
          className="input"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Admin-side notes…"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        <button onClick={remove} type="button" className="btn btn-danger">
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </button>
        <button onClick={save} type="button" disabled={saving} className="btn btn-primary">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Save & notify client
        </button>
      </div>
    </div>
  );
}
