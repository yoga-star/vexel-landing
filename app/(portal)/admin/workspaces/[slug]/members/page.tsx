import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import MembersManager from '@/components/portal/admin/MembersManager';
import type { Workspace, WorkspaceMember } from '@/lib/portal/types';

export default async function MembersPage({ params }: { params: { slug: string } }) {
  await requireAdmin();
  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) notFound();

  const { data: membersData } = await admin
    .from('workspace_members')
    .select('*')
    .eq('workspace_id', workspace.id)
    .order('invited_at', { ascending: true });

  return (
    <div className="max-w-2xl">
      <Link href={`/admin/workspaces/${params.slug}`} className="text-xs text-neutral-500 mono hover:text-neutral-300">
        ← Back to {workspace.name}
      </Link>
      <h1 className="text-3xl font-extrabold tracking-tight mt-3 mb-2">Members</h1>
      <p className="text-sm text-neutral-400 mb-6">
        Anyone on this list can sign in via magic link and see this workspace only.
      </p>
      <MembersManager
        workspace={workspace as Workspace}
        initialMembers={(membersData ?? []) as WorkspaceMember[]}
      />
    </div>
  );
}
