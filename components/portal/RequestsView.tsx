'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Calendar, Clock } from 'lucide-react';
import PriorityPill from './PriorityPill';
import { cn, fmtDate, fmtRelative } from '@/lib/portal/utils';
import type { UrgentRequest, RequestStatus } from '@/lib/portal/types';

const TABS: { key: RequestStatus; label: string }[] = [
  { key: 'new', label: 'New' },
  { key: 'in_progress', label: 'In progress' },
  { key: 'done', label: 'Done' },
];

export default function RequestsView({
  requests,
  workspaceSlug,
  isAdmin,
}: {
  requests: UrgentRequest[];
  workspaceSlug: string;
  isAdmin: boolean;
}) {
  const [tab, setTab] = useState<RequestStatus>('new');

  const counts = useMemo(() => {
    const out: Record<RequestStatus, number> = { new: 0, in_progress: 0, done: 0 };
    for (const r of requests) out[r.status]++;
    return out;
  }, [requests]);

  const filtered = useMemo(
    () => requests.filter((r) => r.status === tab),
    [requests, tab]
  );

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-1 mb-5 border-b border-white/5 overflow-x-auto no-scrollbar">
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'relative px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap',
                active ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
              )}
            >
              {t.label}
              <span className="ml-2 text-[11px] text-neutral-500 mono">
                {counts[t.key]}
              </span>
              {active && (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[color:var(--portal-accent,#FF5B1F)]" />
              )}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-10 text-center">
          <p className="text-neutral-400 text-sm">No requests in {TABS.find(t => t.key === tab)?.label}.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((r) => {
            const overdue =
              r.due_date && r.status !== 'done' && new Date(r.due_date) < new Date();
            const content = (
              <>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <PriorityPill priority={r.priority} />
                    {overdue && (
                      <span className="pill text-red-200 bg-red-500/20 border-red-400/50">
                        Overdue
                      </span>
                    )}
                  </div>
                  <p className="font-medium text-base text-neutral-100 leading-snug mb-1">
                    {r.title}
                  </p>
                  {r.description && (
                    <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
                      {r.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-neutral-500 mono">
                    <span>{r.requested_by_email}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {fmtRelative(r.created_at)}
                    </span>
                    {r.due_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> Due {fmtDate(r.due_date)}
                      </span>
                    )}
                  </div>
                </div>
                {isAdmin && (
                  <span className="text-neutral-600 hidden md:block">→</span>
                )}
              </>
            );
            const cls = cn(
              'glass p-5 flex flex-col md:flex-row md:items-center gap-4',
              isAdmin && 'glass-hover'
            );
            return (
              <li key={r.id}>
                {isAdmin ? (
                  <Link
                    href={`/admin/workspaces/${workspaceSlug}/requests/${r.id}`}
                    className={cls}
                  >
                    {content}
                  </Link>
                ) : (
                  <div className={cls}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
