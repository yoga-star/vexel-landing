'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Send, Loader2, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { fmtRelative } from '@/lib/portal/utils';
import type { PostComment } from '@/lib/portal/types';

export default function CommentThread({
  postId,
  comments: initial,
  currentEmail,
}: {
  postId: string;
  comments: PostComment[];
  currentEmail: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState('');
  const [posting, setPosting] = useState(false);

  async function send() {
    const trimmed = message.trim();
    if (!trimmed) return;
    setPosting(true);
    try {
      const res = await fetch(`/api/portal/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || 'Failed');
      }
      setMessage('');
      startTransition(() => router.refresh());
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to post');
    } finally {
      setPosting(false);
    }
  }

  return (
    <div className="glass p-5 md:p-6">
      {initial.length === 0 ? (
        <div className="py-6 text-center">
          <MessageSquare className="w-6 h-6 mx-auto text-neutral-500 mb-2" strokeWidth={1.5} />
          <p className="text-sm text-neutral-500">
            No feedback yet — be the first.
          </p>
        </div>
      ) : (
        <ul className="space-y-5 mb-5">
          {initial.map((c) => {
            const mine = c.author_email.toLowerCase() === currentEmail.toLowerCase();
            return (
              <li key={c.id} className="flex gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${
                    c.is_change_request
                      ? 'bg-amber-400/15 text-amber-300 border border-amber-400/40'
                      : 'bg-white/8 text-neutral-300 border border-white/10'
                  }`}
                >
                  {c.author_email.slice(0, 1).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-sm font-medium">
                      {mine ? 'You' : c.author_email}
                    </span>
                    {c.is_change_request && (
                      <span className="pill text-amber-300 bg-amber-400/15 border-amber-400/50">
                        Change request
                      </span>
                    )}
                    <span className="text-[11px] text-neutral-500 mono">{fmtRelative(c.created_at)}</span>
                  </div>
                  <p className="text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed">
                    {c.message}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="flex gap-2 border-t border-white/5 pt-4">
        <input
          type="text"
          className="input flex-1"
          placeholder="Add a note…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          disabled={posting}
        />
        <button
          onClick={send}
          disabled={posting || !message.trim()}
          className="btn btn-primary !px-4"
        >
          {posting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
