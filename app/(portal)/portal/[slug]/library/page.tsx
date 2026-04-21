import { requireWorkspaceAccess } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { FolderOpen } from 'lucide-react';
import EmptyState from '@/components/portal/EmptyState';
import LibraryView from '@/components/portal/LibraryView';
import type { Asset } from '@/lib/portal/types';

export default async function LibraryPage({ params }: { params: { slug: string } }) {
  const { workspace, isAdmin } = await requireWorkspaceAccess(params.slug);
  const admin = createAdminClient();

  const { data } = await admin
    .from('assets')
    .select('*')
    .eq('workspace_id', workspace.id)
    .order('created_at', { ascending: false });

  const assets = (data ?? []) as Asset[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Asset library</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1">
            Your finals, on tap.
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-md">
            Every final file we&apos;ve delivered lives here. Preview, download, or grab a whole
            month as a ZIP.
          </p>
        </div>
      </div>

      {assets.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="Library is empty"
          description={
            isAdmin
              ? 'Upload the first batch of assets from the admin panel.'
              : 'Finals will show up here as soon as we deliver them.'
          }
        />
      ) : (
        <LibraryView assets={assets} workspaceSlug={workspace.slug} />
      )}
    </div>
  );
}
