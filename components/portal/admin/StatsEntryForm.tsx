'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { ChannelStats, Workspace } from '@/lib/portal/types';

function weekStartISO(d = new Date()): string {
  const dt = new Date(d);
  const day = dt.getDay();
  const diff = (day === 0 ? -6 : 1) - day; // Monday
  dt.setDate(dt.getDate() + diff);
  return dt.toISOString().slice(0, 10);
}

export default function StatsEntryForm({
  workspace,
  latest,
}: {
  workspace: Workspace;
  latest?: ChannelStats;
}) {
  const router = useRouter();
  const [week, setWeek] = useState(weekStartISO());
  const [ig, setIg] = useState(latest?.instagram_followers?.toString() ?? '');
  const [igGrowth, setIgGrowth] = useState(latest?.instagram_growth_weekly?.toString() ?? '');
  const [fb, setFb] = useState(latest?.facebook_followers?.toString() ?? '');
  const [siteVisitors, setSiteVisitors] = useState(latest?.website_visitors?.toString() ?? '');
  const [topPostUrl, setTopPostUrl] = useState(latest?.top_post_url ?? '');
  const [topPostReach, setTopPostReach] = useState(latest?.top_post_reach?.toString() ?? '');
  const [topPostThumb, setTopPostThumb] = useState(latest?.top_post_thumbnail_url ?? '');
  const [notes, setNotes] = useState(latest?.notes ?? '');
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/portal/workspaces/${workspace.slug}/stats`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          recorded_for_week_starting: week,
          instagram_followers: toInt(ig),
          instagram_growth_weekly: toInt(igGrowth),
          facebook_followers: toInt(fb),
          website_visitors: toInt(siteVisitors),
          top_post_url: topPostUrl.trim() || null,
          top_post_reach: toInt(topPostReach),
          top_post_thumbnail_url: topPostThumb.trim() || null,
          notes: notes.trim() || null,
        }),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success('Stats saved');
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="glass p-6 space-y-5">
      <div>
        <label className="label mb-2 block">Week starting</label>
        <input
          type="date"
          className="input max-w-[220px]"
          value={week}
          onChange={(e) => setWeek(e.target.value)}
          required
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Instagram followers" value={ig} onChange={setIg} type="number" />
        <Field label="IG growth this week" value={igGrowth} onChange={setIgGrowth} type="number" placeholder="e.g. 234 or -12" />
        <Field label="Facebook page likes" value={fb} onChange={setFb} type="number" />
        <Field label="Website visitors (this week)" value={siteVisitors} onChange={setSiteVisitors} type="number" />
      </div>

      <div className="border-t border-white/5 pt-4 space-y-4">
        <p className="label">Top post (optional)</p>
        <Field label="Post URL" value={topPostUrl} onChange={setTopPostUrl} placeholder="https://instagram.com/p/…" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Reach / views" value={topPostReach} onChange={setTopPostReach} type="number" />
          <Field label="Thumbnail URL" value={topPostThumb} onChange={setTopPostThumb} placeholder="https://…" />
        </div>
      </div>

      <div>
        <label className="label mb-2 block">Internal notes (not shown to client)</label>
        <textarea className="input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>

      <div className="flex justify-end border-t border-white/5 pt-4">
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Save stats
        </button>
      </div>
    </form>
  );
}

function toInt(s: string): number | null {
  if (s.trim() === '') return null;
  const n = parseInt(s, 10);
  return Number.isNaN(n) ? null : n;
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label mb-2 block">{label}</label>
      <input
        type={type}
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
