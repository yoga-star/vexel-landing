import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Plus, Users, BarChart3, FolderUp, Calendar, MessagesSquare, Settings, LogIn } from 'lucide-react';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import EditWorkspaceForm from '@/components/portal/admin/EditWorkspaceForm';
import type { Workspace } from '@/lib/portal/types';

export default async function AdminWorkspacePage({
  params,
}: {
  params: { slug: string };
}) {
  await requireAdmin();
  const admin = createAdminClient();

  const { data: workspace } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) notFound();
  const ws = workspace as Workspace;

  const [membersRes, postCountRes, reqCountRes] = await Promise.all([
    admin.from('workspace_members').select('id').eq('workspace_id', ws.id),
    admin.from('content_posts').select('id', { count: 'exact', head: true }).eq('workspace_id', ws.id),
    admin.from('urgent_requests').select('id', { count: 'exact', head: true }).eq('workspace_id', ws.id),
  ]);

  const memberCount = membersRes.data?.length ?? 0;
  const postCount = postCountRes.count ?? 0;
  const reqCount = reqCountRes.count ?? 0;

  const tiles = [
    { href: `/portal/${ws.slug}`, icon: LogIn, label: 'Open client view', desc: 'See what the client sees.' },
    { href: `/admin/workspaces/${ws.slug}/stats`, icon: BarChart3, label: 'Weekly stats', desc: 'Update channel numbers.' },
    { href: `/admin/workspaces/${ws.slug}/posts/new`, icon: Plus, label: 'New content post', desc: `${postCount} posts so far` },
    { href: `/portal/${ws.slug}/calendar`, icon: Calendar, label: 'Calendar view', desc: 'Browse the month.' },
    { href: `/admin/workspaces/${ws.slug}/library/upload`, icon: FolderUp, label: 'Upload assets', desc: 'Add finals to library.' },
    { href: `/portal/${ws.slug}/requests`, icon: MessagesSquare, label: 'Requests', desc: `${reqCount} total` },
    { href: `/admin/workspaces/${ws.slug}/members`, icon: Users, label: 'Members', desc: `${memberCount} on this workspace` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin"
          className="text-xs text-neutral-500 hover:text-neutral-300 mono"
        >
          ← All workspaces
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-4 mt-2">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-semibold text-lg"
              style={{
                background: ws.primary_color + '25',
                border: `1px solid ${ws.primary_color}60`,
              }}
            >
              {ws.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="label">Workspace</p>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1">{ws.name}</h1>
              <p className="text-xs text-neutral-500 mono mt-1">/portal/{ws.slug}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tiles.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="glass glass-hover p-5 flex items-start gap-3 group"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: ws.primary_color + '20', color: ws.primary_color }}
            >
              <t.icon className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{t.label}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{t.desc}</p>
            </div>
            <span className="text-neutral-600 group-hover:text-neutral-300 transition-colors">
              →
            </span>
          </Link>
        ))}
      </div>

      {/* Settings form */}
      <div>
        <div className="label-row">
          <span className="label flex items-center gap-2">
            <Settings className="w-3 h-3" /> Settings
          </span>
        </div>
        <EditWorkspaceForm workspace={ws} />
      </div>
    </div>
  );
}
