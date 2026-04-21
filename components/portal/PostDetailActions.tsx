'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Check, X, MessageSquarePlus, Loader2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import Modal from './Modal';
import type { ContentPost, PostStatus } from '@/lib/portal/types';

export default function PostDetailActions({
  post,
  isAdmin,
  workspaceSlug,
  userEmail,
}: {
  post: ContentPost;
  isAdmin: boolean;
  workspaceSlug: string;
  userEmail: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimistic, setOptimistic] = useState<PostStatus | null>(null);
  const [changesOpen, setChangesOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [changesMsg, setChangesMsg] = useState('');

  const status = optimistic || post.status;

  async function updateStatus(newStatus: PostStatus, message?: string) {
    setOptimistic(newStatus);
    try {
      const res = await fetch(`/api/portal/posts/${post.id}/status`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ status: newStatus, message }),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || 'Failed');
      }
      const labels: Record<PostStatus, string> = {
        approved: 'Post approved ✓',
        rejected: 'Post rejected',
        changes_requested: 'Changes requested',
        awaiting_approval: 'Sent for approval',
        published: 'Marked as published',
        draft: 'Moved to draft',
      };
      toast.success(labels[newStatus] || 'Updated');
      setChangesOpen(false);
      setRejectOpen(false);
      startTransition(() => router.refresh());
    } catch (e) {
      setOptimistic(null);
      toast.error(e instanceof Error ? e.message : 'Something went wrong');
    }
  }

  // Client view — approval controls
  const canApprove = !isAdmin && (status === 'awaiting_approval' || status === 'changes_requested');
  const isAwaiting = status === 'awaiting_approval';

  return (
    <>
      {/* Admin utility actions */}
      {isAdmin && (
        <div className="glass p-5">
          <p className="label mb-3">Admin actions</p>
          <div className="grid grid-cols-2 gap-2">
            {status !== 'awaiting_approval' && (
              <button
                disabled={isPending}
                onClick={() => updateStatus('awaiting_approval')}
                className="btn btn-warning text-xs"
              >
                Send for approval
              </button>
            )}
            {status !== 'published' && (
              <button
                disabled={isPending}
                onClick={() => updateStatus('published')}
                className="btn btn-success text-xs"
              >
                Mark published
              </button>
            )}
            {status !== 'draft' && (
              <button
                disabled={isPending}
                onClick={() => updateStatus('draft')}
                className="btn btn-ghost text-xs"
              >
                Back to draft
              </button>
            )}
            {status !== 'approved' && (
              <button
                disabled={isPending}
                onClick={() => updateStatus('approved')}
                className="btn btn-ghost text-xs"
              >
                Mark approved
              </button>
            )}
          </div>
        </div>
      )}

      {/* Client approval block */}
      {canApprove && (
        <div className="glass p-5">
          <p className="label mb-4 flex items-center gap-2">
            {isAwaiting ? 'Your turn — review this post' : 'Update your decision'}
          </p>

          <div className="space-y-2">
            <button
              disabled={isPending}
              onClick={() => updateStatus('approved')}
              className="btn btn-success w-full !py-3 !text-sm"
            >
              {isPending && optimistic === 'approved' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Check className="w-4 h-4" />
              )}
              Approve
            </button>
            <button
              disabled={isPending}
              onClick={() => setChangesOpen(true)}
              className="btn btn-warning w-full !py-3 !text-sm"
            >
              <MessageSquarePlus className="w-4 h-4" /> Request changes
            </button>
            <button
              disabled={isPending}
              onClick={() => setRejectOpen(true)}
              className="btn btn-danger w-full !py-3 !text-sm"
            >
              <X className="w-4 h-4" /> Reject
            </button>
          </div>

          <p className="text-[11px] text-neutral-500 mt-4 leading-relaxed">
            Decisions are recorded as <span className="text-neutral-300 mono">{userEmail}</span> and
            we&apos;re emailed instantly.
          </p>
        </div>
      )}

      {/* Changes Modal */}
      <Modal
        open={changesOpen}
        onClose={() => !isPending && setChangesOpen(false)}
        title="Request changes"
      >
        <div className="space-y-4">
          <p className="text-sm text-neutral-400 leading-relaxed">
            Tell us what to change. The admin is emailed immediately with your feedback.
          </p>
          <textarea
            className="input"
            rows={5}
            placeholder="e.g. The caption is fine but please swap the first image — it feels off-brand."
            value={changesMsg}
            onChange={(e) => setChangesMsg(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setChangesOpen(false)} disabled={isPending} className="btn btn-ghost">
              Cancel
            </button>
            <button
              onClick={() => updateStatus('changes_requested', changesMsg)}
              disabled={isPending || !changesMsg.trim()}
              className="btn btn-warning"
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              Send feedback
            </button>
          </div>
        </div>
      </Modal>

      {/* Reject confirm */}
      <Modal open={rejectOpen} onClose={() => !isPending && setRejectOpen(false)} title="Reject this post?">
        <div className="space-y-4">
          <div className="flex gap-3 p-4 rounded-xl bg-red-500/10 border border-red-400/30">
            <AlertTriangle className="w-5 h-5 text-red-300 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-200 leading-relaxed">
              Rejecting removes this post from the schedule. Use <strong>Request changes</strong> if
              you&apos;d rather iterate on it instead.
            </p>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setRejectOpen(false)} disabled={isPending} className="btn btn-ghost">
              Cancel
            </button>
            <button
              onClick={() => updateStatus('rejected')}
              disabled={isPending}
              className="btn btn-danger"
            >
              {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              Yes, reject
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
