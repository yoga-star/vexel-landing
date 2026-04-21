import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, logActivity } from '@/lib/portal/api';
import { sendMail } from '@/lib/portal/email/resend';
import { tplRequestStatusUpdate } from '@/lib/portal/email/templates';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const admin = createAdminClient();

  const allowed = ['status', 'admin_notes', 'priority', 'due_date'];
  const update: any = { updated_at: new Date().toISOString() };
  for (const k of allowed) if (k in body) update[k] = body[k];

  const { data: request, error } = await admin
    .from('urgent_requests')
    .update(update)
    .eq('id', params.id)
    .select('*, workspaces(slug, name)')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await logActivity({
    workspaceId: request.workspace_id,
    actorEmail: email,
    action: 'request_updated',
    objectType: 'urgent_request',
    objectId: request.id,
    description: `Request "${request.title}" updated to ${request.status}.`,
  });

  // Notify requester of status change
  if ('status' in body) {
    try {
      const ws = (request as unknown as { workspaces: { slug: string; name: string } | null }).workspaces;
      if (ws) {
        const tpl = tplRequestStatusUpdate({
          workspaceName: ws.name,
          workspaceSlug: ws.slug,
          requestId: request.id,
          title: request.title,
          status: request.status,
          note: update.admin_notes || undefined,
        });
        await sendMail({ to: request.requested_by_email, ...tpl });
      }
    } catch (e) {
      console.error('[notify] request status update failed:', e);
    }
  }

  return NextResponse.json({ request });
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const admin = createAdminClient();
  const { error } = await admin.from('urgent_requests').delete().eq('id', params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
