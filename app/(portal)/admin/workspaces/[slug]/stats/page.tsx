import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import StatsEntryForm from '@/components/portal/admin/StatsEntryForm';
import type { ChannelStats, Workspace } from '@/lib/portal/types';
import { fmtDate, fmtNumber } from '@/lib/portal/utils';

export default async function StatsPage({ params }: { params: { slug: string } }) {
  await requireAdmin();
  const admin = createAdminClient();

  const { data: workspace } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) notFound();

  const { data: recent } = await admin
    .from('channel_stats')
    .select('*')
    .eq('workspace_id', workspace.id)
    .order('recorded_for_week_starting', { ascending: false })
    .limit(10);

  return (
    <div className="max-w-3xl space-y-7">
      <div>
        <Link href={`/admin/workspaces/${params.slug}`} className="text-xs text-neutral-500 mono hover:text-neutral-300">
          ← Back to {workspace.name}
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight mt-3 mb-2">Weekly stats</h1>
        <p className="text-sm text-neutral-400">
          Record the numbers shown on the client&apos;s dashboard. Updating the same week overwrites.
        </p>
      </div>

      <StatsEntryForm workspace={workspace as Workspace} latest={recent?.[0] as ChannelStats | undefined} />

      {recent && recent.length > 0 && (
        <div>
          <div className="label-row">
            <span className="label">History</span>
          </div>
          <div className="glass divide-y divide-white/5">
            {recent.map((s: ChannelStats) => (
              <div key={s.id} className="p-4 grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                <div>
                  <p className="text-[11px] text-neutral-500 mono uppercase">Week</p>
                  <p className="font-medium">{fmtDate(s.recorded_for_week_starting)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-neutral-500 mono uppercase">IG</p>
                  <p className="mono">{fmtNumber(s.instagram_followers)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-neutral-500 mono uppercase">FB</p>
                  <p className="mono">{fmtNumber(s.facebook_followers)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-neutral-500 mono uppercase">Site</p>
                  <p className="mono">{fmtNumber(s.website_visitors)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-neutral-500 mono uppercase">Top post</p>
                  <p className="mono">{fmtNumber(s.top_post_reach)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
