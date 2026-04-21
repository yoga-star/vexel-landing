import Link from 'next/link';
import { Plus, Users, Activity, FolderOpen, Calendar as CalendarIcon, MessagesSquare } from 'lucide-react';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import EmptyState from '@/components/portal/EmptyState';
import { fmtDate } from '@/lib/portal/utils';

export default async function AdminHome() {
  await requireAdmin();
  const admin = createAdminClient();

  const { data: workspaces } = await admin
    .from('workspaces')
    .select('*')
    .order('name', { ascending: true });

  // Summary counters (small queries)
  const workspaceIds = (workspaces ?? []).map((w) => w.id);
  const [postsRes, requestsRes, assetsRes] = await Promise.all([
    admin
      .from('content_posts')
      .select('workspace_id, status')
      .in('workspace_id', workspaceIds.length ? workspaceIds : ['00000000-0000-0000-0000-000000000000']),
    admin
      .from('urgent_requests')
      .select('workspace_id, status, priority, title, created_at')
      .in('workspace_id', workspaceIds.length ? workspaceIds : ['00000000-0000-0000-0000-000000000000'])
      .order('created_at', { ascending: false })
      .limit(50),
    admin
      .from('assets')
      .select('workspace_id')
      .in('workspace_id', workspaceIds.length ? workspaceIds : ['00000000-0000-0000-0000-000000000000']),
  ]);

  const byWs = new Map<string, { awaiting: number; newReq: number; urgent: number; assets: number }>();
  (postsRes.data ?? []).forEach((p) => {
    const cur = byWs.get(p.workspace_id) || { awaiting: 0, newReq: 0, urgent: 0, assets: 0 };
    if (p.status === 'awaiting_approval') cur.awaiting++;
    byWs.set(p.workspace_id, cur);
  });
  (requestsRes.data ?? []).forEach((r) => {
    const cur = byWs.get(r.workspace_id) || { awaiting: 0, newReq: 0, urgent: 0, assets: 0 };
    if (r.status === 'new') cur.newReq++;
    if (r.priority === 'urgent' && r.status !== 'done') cur.urgent++;
    byWs.set(r.workspace_id, cur);
  });
  (assetsRes.data ?? []).forEach((a) => {
    const cur = byWs.get(a.workspace_id) || { awaiting: 0, newReq: 0, urgent: 0, assets: 0 };
    cur.assets++;
    byWs.set(a.workspace_id, cur);
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Agency admin</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1">
            All workspaces
          </h1>
          <p className="text-sm text-neutral-400 mt-2">
            Every client workspace you run from here. Click one to manage its content, stats, and library.
          </p>
        </div>
        <Link href="/admin/workspaces/new" className="btn btn-primary">
          <Plus className="w-4 h-4" /> New workspace
        </Link>
      </div>

      {!workspaces || workspaces.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No workspaces yet"
          description="Create your first client workspace to start inviting them."
          cta={
            <Link href="/admin/workspaces/new" className="btn btn-primary">
              <Plus className="w-4 h-4" /> Create workspace
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {workspaces.map((w) => {
            const c = byWs.get(w.id) || { awaiting: 0, newReq: 0, urgent: 0, assets: 0 };
            const flash = c.urgent > 0 || c.newReq > 0;
            return (
              <Link
                key={w.id}
                href={`/admin/workspaces/${w.slug}`}
                className="glass glass-hover p-5 flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-semibold text-base flex-shrink-0"
                    style={{
                      background: w.primary_color + '25',
                      border: `1px solid ${w.primary_color}60`,
                    }}
                  >
                    {w.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-base truncate">{w.name}</p>
                    <p className="text-xs text-neutral-500 mono truncate">/portal/{w.slug}</p>
                    <p className="text-[11px] text-neutral-600 mt-1">
                      Since {fmtDate(w.created_at)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5">
                  <Stat icon={CalendarIcon} label="Awaiting" value={c.awaiting} highlight={c.awaiting > 0} />
                  <Stat icon={MessagesSquare} label="New reqs" value={c.newReq} highlight={c.newReq > 0} />
                  <Stat icon={Activity} label="Urgent" value={c.urgent} highlight={c.urgent > 0} danger />
                  <Stat icon={FolderOpen} label="Files" value={c.assets} />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  highlight,
  danger,
}: {
  icon: any;
  label: string;
  value: number;
  highlight?: boolean;
  danger?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon
        className={`w-3.5 h-3.5 ${
          highlight ? (danger ? 'text-red-400' : 'text-amber-300') : 'text-neutral-500'
        }`}
        strokeWidth={1.75}
      />
      <span className="text-[11px] text-neutral-500 uppercase mono">{label}</span>
      <span
        className={`ml-auto mono text-sm font-semibold ${
          highlight ? (danger ? 'text-red-300' : 'text-amber-200') : 'text-neutral-300'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
