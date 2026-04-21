import Link from 'next/link';
import { requireWorkspaceAccess } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { fmtNumber, fmtRelative, fmtDate } from '@/lib/portal/utils';
import { Instagram, Facebook, Globe2, TrendingUp, Activity, Zap, Calendar, FolderOpen, MessagesSquare } from 'lucide-react';
import UrgentRequestButton from '@/components/portal/UrgentRequestButton';
import StatusBadge from '@/components/portal/StatusBadge';

export default async function WorkspaceDashboard({ params }: { params: { slug: string } }) {
  const { workspace, user } = await requireWorkspaceAccess(params.slug);
  const admin = createAdminClient();

  // Parallel fetches
  const [statsRes, activityRes, upcomingRes, awaitingRes] = await Promise.all([
    admin
      .from('channel_stats')
      .select('*')
      .eq('workspace_id', workspace.id)
      .order('recorded_for_week_starting', { ascending: false })
      .limit(1)
      .maybeSingle(),
    admin
      .from('activity_log')
      .select('*')
      .eq('workspace_id', workspace.id)
      .order('created_at', { ascending: false })
      .limit(8),
    admin
      .from('content_posts')
      .select('*')
      .eq('workspace_id', workspace.id)
      .gte('scheduled_date', new Date().toISOString().slice(0, 10))
      .order('scheduled_date', { ascending: true })
      .limit(4),
    admin
      .from('content_posts')
      .select('id', { count: 'exact', head: true })
      .eq('workspace_id', workspace.id)
      .eq('status', 'awaiting_approval'),
  ]);

  const stats = statsRes.data;
  const activity = activityRes.data ?? [];
  const upcoming = upcomingRes.data ?? [];
  const awaitingCount = awaitingRes.count ?? 0;

  const accent = workspace.primary_color || '#FF5B1F';

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Header strip */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Welcome back</p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-1 leading-[1]">
            {workspace.name}.
          </h1>
        </div>
        <UrgentRequestButton workspaceId={workspace.id} email={user.email || ''} />
      </div>

      {/* Channel snapshot card */}
      <section>
        <div className="label-row">
          <span className="label">Live channel snapshot</span>
        </div>

        <div className="glass p-6 md:p-8">
          {!stats ? (
            <div className="py-10 text-center">
              <p className="text-neutral-400 mb-2">No stats yet.</p>
              <p className="text-xs text-neutral-500">
                Your weekly channel numbers will appear here once we record the first week.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
              {/* Instagram */}
              <StatBlock
                icon={Instagram}
                accent={accent}
                label="Instagram"
                value={fmtNumber(stats.instagram_followers)}
                handle={workspace.instagram_handle}
                href={workspace.instagram_handle ? `https://instagram.com/${workspace.instagram_handle.replace('@','')}` : undefined}
                sub={
                  stats.instagram_growth_weekly != null
                    ? `${stats.instagram_growth_weekly >= 0 ? '+' : ''}${fmtNumber(stats.instagram_growth_weekly)} this week`
                    : undefined
                }
              />
              {/* Facebook */}
              <StatBlock
                icon={Facebook}
                accent={accent}
                label="Facebook"
                value={fmtNumber(stats.facebook_followers)}
                handle={workspace.facebook_handle}
                href={workspace.facebook_handle ? `https://facebook.com/${workspace.facebook_handle}` : undefined}
                sub="Page likes"
              />
              {/* Website */}
              <StatBlock
                icon={Globe2}
                accent={accent}
                label="Website"
                value={fmtNumber(stats.website_visitors)}
                handle={workspace.website_url?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                href={workspace.website_url || undefined}
                sub="Visitors this week"
              />
              {/* Top post */}
              <div className="flex flex-col">
                <p className="label flex items-center gap-1.5 mb-3">
                  <TrendingUp className="w-3 h-3" /> Top post
                </p>
                {stats.top_post_url ? (
                  <a
                    href={stats.top_post_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    {stats.top_post_thumbnail_url ? (
                      <div
                        className="w-14 h-14 rounded-lg bg-cover bg-center flex-shrink-0 border border-white/10"
                        style={{ backgroundImage: `url(${stats.top_post_thumbnail_url})` }}
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                        <TrendingUp className="w-5 h-5 text-neutral-500" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="mono text-xl font-semibold leading-tight">
                        {fmtNumber(stats.top_post_reach)}
                      </p>
                      <p className="text-xs text-neutral-500 truncate group-hover:text-neutral-300 transition-colors">
                        reach — view →
                      </p>
                    </div>
                  </a>
                ) : (
                  <p className="text-sm text-neutral-500">—</p>
                )}
              </div>
            </div>
          )}

          {stats && (
            <div className="mt-6 pt-5 border-t border-white/5 flex items-center gap-2 text-xs text-neutral-500">
              <Activity className="w-3 h-3" />
              Stats updated {fmtDate(stats.recorded_at)} · Week starting{' '}
              {fmtDate(stats.recorded_for_week_starting)}
            </div>
          )}
        </div>
      </section>

      {/* Two-column: upcoming + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
        {/* Upcoming posts */}
        <section className="lg:col-span-3">
          <div className="label-row">
            <span className="label">Coming up</span>
            {awaitingCount > 0 && (
              <span className="pill text-amber-300 bg-amber-400/10 border-amber-400/50">
                <span className="dot w-[6px] h-[6px] rounded-full bg-amber-400" />
                {awaitingCount} awaiting your approval
              </span>
            )}
          </div>

          {upcoming.length === 0 ? (
            <div className="glass p-8 text-center">
              <Calendar className="w-8 h-8 mx-auto text-neutral-500 mb-3" strokeWidth={1.5} />
              <p className="text-sm text-neutral-400">No upcoming posts on the calendar yet.</p>
              <Link
                href={`/portal/${workspace.slug}/calendar`}
                className="btn btn-ghost mt-4"
              >
                Open calendar
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map((p) => (
                <Link
                  key={p.id}
                  href={`/portal/${workspace.slug}/posts/${p.id}`}
                  className="glass glass-hover p-4 flex items-center gap-4"
                >
                  {p.media_urls?.[0] ? (
                    <div
                      className="w-16 h-16 rounded-lg bg-cover bg-center flex-shrink-0 border border-white/10"
                      style={{ backgroundImage: `url(${p.media_urls[0]})` }}
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-white/5 border border-white/10 flex-shrink-0 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-neutral-500" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <StatusBadge status={p.status} />
                      <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wide">
                        {p.channel} · {p.post_type}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-300 line-clamp-1">
                      {p.caption || <span className="italic text-neutral-500">No caption yet</span>}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1 mono">
                      {fmtDate(p.scheduled_date)}{p.scheduled_time ? ` · ${p.scheduled_time.slice(0, 5)}` : ''}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Activity */}
        <section className="lg:col-span-2">
          <div className="label-row">
            <span className="label">Recent activity</span>
          </div>
          <div className="glass p-5">
            {activity.length === 0 ? (
              <p className="text-sm text-neutral-500 py-4 text-center">
                Nothing here yet. As things happen, you&apos;ll see them.
              </p>
            ) : (
              <ul className="space-y-4">
                {activity.map((a) => (
                  <li key={a.id} className="flex gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                      style={{ background: accent + '20', color: accent }}
                    >
                      <Zap className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-neutral-200 leading-snug">
                        {a.description || a.action}
                      </p>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {a.actor_email} · {fmtRelative(a.created_at)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Shortcuts */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ShortcutCard
            href={`/portal/${workspace.slug}/calendar`}
            icon={Calendar}
            title="Content calendar"
            desc="30-day view"
            accent={accent}
          />
          <ShortcutCard
            href={`/portal/${workspace.slug}/requests`}
            icon={MessagesSquare}
            title="Your requests"
            desc="Open & in progress"
            accent={accent}
          />
          <ShortcutCard
            href={`/portal/${workspace.slug}/library`}
            icon={FolderOpen}
            title="Asset library"
            desc="Download finals"
            accent={accent}
          />
        </div>
      </section>
    </div>
  );
}

function StatBlock({
  icon: Icon,
  label,
  value,
  handle,
  href,
  sub,
  accent,
}: {
  icon: any;
  label: string;
  value: string;
  handle?: string | null;
  href?: string;
  sub?: string;
  accent: string;
}) {
  const inner = (
    <>
      <p className="label flex items-center gap-1.5 mb-3">
        <Icon className="w-3 h-3" /> {label}
      </p>
      <p className="mono text-3xl font-semibold leading-none tracking-tight">{value}</p>
      {handle && (
        <p className="text-xs text-neutral-400 mt-2 truncate" style={{ color: handle ? undefined : 'transparent' }}>
          {handle}
        </p>
      )}
      {sub && <p className="text-xs mt-1" style={{ color: accent }}>{sub}</p>}
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block group">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}

function ShortcutCard({
  href,
  icon: Icon,
  title,
  desc,
  accent,
}: {
  href: string;
  icon: any;
  title: string;
  desc: string;
  accent: string;
}) {
  return (
    <Link href={href} className="glass glass-hover p-5 flex items-center gap-4 group">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: accent + '20', color: accent }}
      >
        <Icon className="w-4 h-4" strokeWidth={1.75} />
      </div>
      <div>
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs text-neutral-500">{desc}</p>
      </div>
      <span className="ml-auto text-neutral-600 group-hover:text-neutral-300 transition-colors">→</span>
    </Link>
  );
}
