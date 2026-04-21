import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import AdminRequestActions from '@/components/portal/admin/AdminRequestActions';
import PriorityPill from '@/components/portal/PriorityPill';
import { fmtDateTime, fmtDate } from '@/lib/portal/utils';
import type { UrgentRequest } from '@/lib/portal/types';

export default async function AdminRequestDetail({
  params,
}: {
  params: { slug: string; id: string };
}) {
  await requireAdmin();
  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) notFound();

  const { data: request } = await admin
    .from('urgent_requests')
    .select('*')
    .eq('id', params.id)
    .eq('workspace_id', workspace.id)
    .maybeSingle();
  if (!request) notFound();

  const r = request as UrgentRequest;

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        href={`/portal/${params.slug}/requests`}
        className="text-xs text-neutral-500 mono hover:text-neutral-300"
      >
        ← All requests
      </Link>

      <div className="glass p-6">
        <div className="flex items-center gap-2 flex-wrap mb-4">
          <PriorityPill priority={r.priority} />
          <span className="pill border-white/10 bg-white/5 text-neutral-300 capitalize">
            {r.status.replace('_', ' ')}
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 leading-tight">
          {r.title}
        </h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500 mono mb-5">
          <span>From: {r.requested_by_email}</span>
          <span>Received: {fmtDateTime(r.created_at)}</span>
          {r.due_date && <span>Due: {fmtDate(r.due_date)}</span>}
        </div>
        {r.description && (
          <div className="rounded-xl bg-white/[0.03] border border-white/5 p-4 text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed">
            {r.description}
          </div>
        )}
      </div>

      <AdminRequestActions request={r} workspaceSlug={params.slug} />
    </div>
  );
}
