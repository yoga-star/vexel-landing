'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Image as ImageIcon, Video, FileText } from 'lucide-react';
import { STATUS_META, type PostStatus, type PostChannel, type PostType } from '@/lib/portal/types';
import { cn, getMonthDays, ymd } from '@/lib/portal/utils';

interface PostLite {
  id: string;
  scheduled_date: string;
  scheduled_time: string | null;
  channel: PostChannel;
  post_type: PostType;
  caption: string;
  status: PostStatus;
  media_urls: string[];
}

type Filter = 'all' | 'instagram' | 'facebook' | 'awaiting_approval' | 'approved';

export default function CalendarView({
  workspaceSlug,
  accent,
  year,
  month,
  posts,
  isAdmin,
}: {
  workspaceSlug: string;
  accent: string;
  year: number;
  month: number;
  posts: PostLite[];
  isAdmin: boolean;
}) {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('all');

  const filteredPosts = useMemo(() => {
    if (filter === 'all') return posts;
    if (filter === 'instagram') return posts.filter((p) => p.channel === 'instagram' || p.channel === 'both');
    if (filter === 'facebook') return posts.filter((p) => p.channel === 'facebook' || p.channel === 'both');
    if (filter === 'awaiting_approval') return posts.filter((p) => p.status === 'awaiting_approval');
    if (filter === 'approved') return posts.filter((p) => p.status === 'approved' || p.status === 'published');
    return posts;
  }, [posts, filter]);

  const postsByDate = useMemo(() => {
    const map = new Map<string, PostLite[]>();
    for (const p of filteredPosts) {
      const arr = map.get(p.scheduled_date) || [];
      arr.push(p);
      map.set(p.scheduled_date, arr);
    }
    return map;
  }, [filteredPosts]);

  const { days } = getMonthDays(year, month);
  const monthName = new Date(Date.UTC(year, month, 1)).toLocaleString('en-IN', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const todayStr = ymd(new Date());

  const prevMonth = () => {
    const d = new Date(Date.UTC(year, month - 1, 1));
    router.push(`?ym=${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`);
  };
  const nextMonth = () => {
    const d = new Date(Date.UTC(year, month + 1, 1));
    router.push(`?ym=${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`);
  };
  const goToday = () => {
    const d = new Date();
    router.push(`?ym=${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  };

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'instagram', label: 'Instagram' },
    { key: 'facebook', label: 'Facebook' },
    { key: 'awaiting_approval', label: 'Awaiting approval' },
    { key: 'approved', label: 'Approved' },
  ];

  const dow = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Content calendar</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1">{monthName}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={prevMonth} className="btn btn-ghost !px-3" aria-label="Previous month">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={goToday} className="btn btn-ghost text-xs">
            Today
          </button>
          <button onClick={nextMonth} className="btn btn-ghost !px-3" aria-label="Next month">
            <ChevronRight className="w-4 h-4" />
          </button>
          {isAdmin && (
            <Link
              href={`/admin/workspaces/${workspaceSlug}/posts/new`}
              className="btn btn-primary ml-1"
            >
              <Plus className="w-4 h-4" /> New post
            </Link>
          )}
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border',
                active
                  ? 'bg-white/10 text-white border-white/20'
                  : 'bg-transparent text-neutral-400 border-white/10 hover:bg-white/5 hover:text-white'
              )}
            >
              {f.label}
            </button>
          );
        })}
        <span className="ml-auto text-xs text-neutral-500 self-center mono">
          {filteredPosts.length} post{filteredPosts.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* DOW header (desktop) */}
      <div className="hidden md:grid grid-cols-7 gap-2">
        {dow.map((d) => (
          <div key={d} className="label text-center py-2">
            {d}
          </div>
        ))}
      </div>

      {/* Desktop grid */}
      <div className="hidden md:grid grid-cols-7 gap-2">
        {days.map((day, idx) => {
          if (!day) return <div key={`e${idx}`} className="cal-cell empty" />;
          const key = ymd(day);
          const items = postsByDate.get(key) || [];
          const isToday = key === todayStr;
          return (
            <div
              key={key}
              className={cn('cal-cell flex flex-col', isToday && 'today')}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={cn('text-xs font-medium', isToday ? 'text-white' : 'text-neutral-400')}>
                  {day.getUTCDate()}
                </span>
                {items.length > 0 && (
                  <span className="text-[10px] text-neutral-500 font-mono">
                    {items.length}
                  </span>
                )}
              </div>
              <div className="space-y-1 flex-1 overflow-hidden">
                {items.slice(0, 3).map((p) => (
                  <PostChip key={p.id} post={p} slug={workspaceSlug} accent={accent} />
                ))}
                {items.length > 3 && (
                  <Link
                    href={`/portal/${workspaceSlug}/posts/${items[3].id}`}
                    className="block text-[10px] text-neutral-500 hover:text-neutral-300 transition-colors px-1 mono"
                  >
                    +{items.length - 3} more
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile list */}
      <div className="md:hidden space-y-2">
        {days.filter(Boolean).map((day) => {
          const d = day as Date;
          const key = ymd(d);
          const items = postsByDate.get(key) || [];
          const isToday = key === todayStr;
          const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()];
          return (
            <div
              key={key}
              className={cn(
                'rounded-xl border p-3',
                isToday ? 'border-[rgba(255,91,31,0.6)] bg-[rgba(255,91,31,0.05)]' : 'border-white/5 bg-white/[0.02]'
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className={cn('text-lg font-semibold', isToday ? 'text-white' : 'text-neutral-200')}>
                    {d.getUTCDate()}
                  </span>
                  <span className="text-xs text-neutral-500 ml-2 uppercase tracking-wide">{weekday}</span>
                </div>
                {items.length > 0 && (
                  <span className="text-[11px] mono text-neutral-500">
                    {items.length} post{items.length === 1 ? '' : 's'}
                  </span>
                )}
              </div>
              {items.length > 0 && (
                <div className="space-y-1.5">
                  {items.map((p) => (
                    <PostChip key={p.id} post={p} slug={workspaceSlug} accent={accent} fullWidth />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PostChip({
  post,
  slug,
  accent,
  fullWidth,
}: {
  post: PostLite;
  slug: string;
  accent: string;
  fullWidth?: boolean;
}) {
  const meta = STATUS_META[post.status];
  const TypeIcon =
    post.post_type === 'reel' ? Video : post.post_type === 'story' ? FileText : ImageIcon;
  return (
    <Link
      href={`/portal/${slug}/posts/${post.id}`}
      className={cn(
        'block rounded-md border text-[11px] leading-tight px-2 py-1.5 hover:bg-white/5 transition-colors',
        meta.border,
        meta.bg
      )}
    >
      <div className="flex items-center gap-1.5">
        <TypeIcon className="w-3 h-3 flex-shrink-0 opacity-70" />
        {post.scheduled_time && (
          <span className="mono text-[10px] text-neutral-400 flex-shrink-0">
            {post.scheduled_time.slice(0, 5)}
          </span>
        )}
        <span className={cn('truncate', meta.text, fullWidth && 'flex-1')}>
          {post.caption?.split('\n')[0].slice(0, 60) || '—'}
        </span>
      </div>
    </Link>
  );
}
