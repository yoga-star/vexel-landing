import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, logActivity } from '@/lib/portal/api';
import { sendMail } from '@/lib/portal/email/resend';
import { tplPostAwaitingApproval } from '@/lib/portal/email/templates';

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const admin = createAdminClient();

  const prev = await admin.from('content_posts').select('*').eq('id', params.id).maybeSingle();
  if (!prev.data) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const allowed = [
    'scheduled_date',
    'scheduled_time',
    'channel',
    'post_type',
    'caption',
    'hashtags',
    'media_urls',
    'status',
  ];
  const update: any = { updated_at: new Date().toISOString() };
  for (const k of allowed) if (k in body) update[k] = body[k];

  const { data: post, error } = await admin
    .from('content_posts')
    .update(update)
    .eq('id', params.id)
    .select('*')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // If newly set to awaiting_approval, notify members
  if (post.status === 'awaiting_approval' && prev.data.status !== 'awaiting_approval') {
    const { data: ws } = await admin
      .from('workspaces')
      .select('name, slug, primary_color')
      .eq('id', post.workspace_id)
      .maybeSingle();
    const { data: members } = await admin
      .from('workspace_members')
      .select('email')
      .eq('workspace_id', post.workspace_id);
    if (ws && members && members.length > 0) {
      try {
        const tpl = tplPostAwaitingApproval({
          workspaceName: ws.name,
          workspaceSlug: ws.slug,
          postId: post.id,
          caption: post.caption || '',
          scheduledFor: `${post.scheduled_date}${post.scheduled_time ? ' ' + String(post.scheduled_time).slice(0, 5) : ''}`,
          accent: ws.primary_color,
        });
        await sendMail({ to: members.map((m) => m.email), ...tpl });
      } catch (e) {
        console.error('[notify] failed:', e);
      }
    }
  }

  await logActivity({
    workspaceId: post.workspace_id,
    actorEmail: email,
    action: 'post_updated',
    objectType: 'content_post',
    objectId: post.id,
    description: 'Post updated.',
  });

  return NextResponse.json({ post });
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const admin = createAdminClient();
  const prev = await admin.from('content_posts').select('workspace_id').eq('id', params.id).maybeSingle();
  const { error } = await admin.from('content_posts').delete().eq('id', params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (prev.data) {
    await logActivity({
      workspaceId: prev.data.workspace_id,
      actorEmail: email,
      action: 'post_deleted',
      objectType: 'content_post',
      objectId: params.id,
      description: 'Post deleted.',
    });
  }
  return NextResponse.json({ ok: true });
}
