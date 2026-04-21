import { requireWorkspaceAccess } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { MessagesSquare } from 'lucide-react';
import EmptyState from '@/components/portal/EmptyState';
import RequestsView from '@/components/portal/RequestsView';
import UrgentRequestButton from '@/components/portal/UrgentRequestButton';
import type { UrgentRequest } from '@/lib/portal/types';

export default async function RequestsPage({ params }: { params: { slug: string } }) {
  const { workspace, user, isAdmin } = await requireWorkspaceAccess(params.slug);
  const admin = createAdminClient();

  const { data } = await admin
    .from('urgent_requests')
    .select('*')
    .eq('workspace_id', workspace.id)
    .order('created_at', { ascending: false });

  const requests = (data ?? []) as UrgentRequest[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Your requests</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-1">
            Anything urgent?
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-md">
            Drop anything you need — a poster, a deck, a quick update. We aim to reply within one
            working day, faster for anything marked urgent.
          </p>
        </div>
        <UrgentRequestButton workspaceId={workspace.id} email={user.email || ''} />
      </div>

      {requests.length === 0 ? (
        <EmptyState
          icon={MessagesSquare}
          title="No requests yet"
          description="When you hit Request something on the dashboard, it shows up here."
        />
      ) : (
        <RequestsView
          requests={requests}
          workspaceSlug={workspace.slug}
          isAdmin={isAdmin}
        />
      )}
    </div>
  );
}
