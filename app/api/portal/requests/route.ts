import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, assertWorkspaceMember, unauthorized, forbidden, badRequest, logActivity } from '@/lib/portal/api';
import { sendMail } from '@/lib/portal/email/resend';
import { tplRequestCreated } from '@/lib/portal/email/templates';

export async function POST(req: Request) {
  const { email } = await getAuthContext();
  if (!email) return unauthorized();

  const body = await req.json().catch(() => ({}));
  const workspace_id = body.workspace_id as string;
  const title = (body.title || '').toString().trim();
  const description = body.description ? String(body.description).trim() : null;
  const priority = ['low', 'medium', 'urgent'].includes(body.priority) ? body.priority : 'medium';
  const due_date = body.due_date || null;

  if (!workspace_id || !title) return badRequest('workspace_id and title required');
  const canAccess = await assertWorkspaceMember(workspace_id, email);
  if (!canAccess) return forbidden();

  const admin = createAdminClient();
  const { data: request, error } = await admin
    .from('urgent_requests')
    .insert({
      workspace_id,
      requested_by_email: email,
      title,
      description,
      priority,
      due_date,
    })
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await logActivity({
    workspaceId: workspace_id,
    actorEmail: email,
    action: 'request_created',
    objectType: 'urgent_request',
    objectId: request.id,
    description: `${email} raised a${priority === 'urgent' ? 'n URGENT' : ''} request: "${title}"`,
  });

  // Email admin
  const { data: ws } = await admin.from('workspaces').select('name, slug').eq('id', workspace_id).maybeSingle();
  const adminEmail = process.env.ADMIN_EMAIL;
  if (ws && adminEmail) {
    try {
      const tpl = tplRequestCreated({
        workspaceName: ws.name,
        workspaceSlug: ws.slug,
        requestId: request.id,
        title,
        description,
        priority,
        requesterEmail: email,
        dueDate: due_date,
      });
      await sendMail({ to: adminEmail, ...tpl });
    } catch (e) {
      console.error('[notify] request_created failed:', e);
    }
  }

  return NextResponse.json({ request });
}
