'use client';

import { useState } from 'react';
import { Zap, Loader2 } from 'lucide-react';
import Modal from './Modal';
import { toast } from 'sonner';

export default function UrgentRequestButton({
  workspaceId,
  email,
}: {
  workspaceId: string;
  email: string;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'urgent'>('medium');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!title.trim()) {
      toast.error('Give it a title');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/portal/requests', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          workspace_id: workspaceId,
          title: title.trim(),
          description: description.trim() || null,
          priority,
          due_date: dueDate || null,
        }),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || 'Failed');
      }
      toast.success('Request sent', { description: 'We got it — we\u2019ll reply shortly.' });
      setOpen(false);
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
      // Soft refresh for activity feed
      setTimeout(() => window.location.reload(), 400);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to submit');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn btn-primary">
        <Zap className="w-4 h-4" /> Request something
      </button>

      <Modal open={open} onClose={() => (!loading ? setOpen(false) : null)} title="New request" size="lg">
        <div className="space-y-4">
          <div>
            <label className="label mb-2 block">Title</label>
            <input
              className="input"
              placeholder="e.g. Poster for tomorrow's webinar"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              autoFocus
            />
          </div>
          <div>
            <label className="label mb-2 block">Description</label>
            <textarea
              className="input"
              placeholder="Add context, deadlines, reference links — anything useful."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label mb-2 block">Priority</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['low', 'medium', 'urgent'] as const).map((p) => {
                  const active = priority === p;
                  const color =
                    p === 'urgent'
                      ? 'text-red-200 bg-red-500/20 border-red-400/50'
                      : p === 'medium'
                      ? 'text-amber-200 bg-amber-400/15 border-amber-400/40'
                      : 'text-neutral-300 bg-white/5 border-white/10';
                  return (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`py-2 rounded-lg text-xs capitalize transition-colors border ${
                        active ? color : 'text-neutral-400 bg-transparent border-white/5 hover:bg-white/5'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label className="label mb-2 block">Due by (optional)</label>
              <input
                type="date"
                className="input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-white/5">
            <button onClick={() => setOpen(false)} disabled={loading} className="btn btn-ghost">
              Cancel
            </button>
            <button onClick={submit} disabled={loading} className="btn btn-primary">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              Send request
            </button>
          </div>
          <p className="text-xs text-neutral-500">
            Submitted by <span className="text-neutral-300 mono">{email}</span>
          </p>
        </div>
      </Modal>
    </>
  );
}
