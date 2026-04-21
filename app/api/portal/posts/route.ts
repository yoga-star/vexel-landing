import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, logActivity, badRequest } from '@/lib/portal/api';
import { sendMail } from '@/lib/portal/email/resend';
import { tplPostAwaitingApproval } from '@/lib/portal/email/templates';
import type { PostChannel, PostStatus, PostType } from '@/lib/portal/types';

export async function POST(req: Request) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const workspace_id = body.workspace_id as string;
  if (!workspace_id) return badRequest('workspace_id required');

  const admin = createAdminClient();

  const payload = {
    workspace_id,
    scheduled_date: body.scheduled_date,
    scheduled_time: body.scheduled_time || null,
    channel: (body.channel || 'instagram') as PostChannel,
    post_type: (body.post_type || 'post') as PostType,
    caption: body.caption || '',
    hashtags: body.hashtags || '',
    media_urls: Array.isArray(body.media_urls) ? body.media_urls : [],
    status: (body.status || 'draft') as PostStatus,
  };
  if (!payload.scheduled_date) return badRequest('scheduled_date required');

  const { data: post, error } = await admin
    .from('content_posts')
    .insert(payload)
    .select('*')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await logActivity({
    workspaceId: workspace_id,
    actorEmail: email,
    action: `post_${post.status}`,
    objectType: 'content_post',
    objectId: post.id,
    description: payload.status === 'awaiting_approval' ? 'New post sent for approval.' : 'New post drafted.',
  });

  // If sent for approval immediately, email members
  if (payload.status === 'awaiting_approval') {
    const { data: ws } = await admin
      .from('workspaces')
      .select('name, slug, primary_color')
      .eq('id', workspace_id)
      .maybeSingle();
    const { data: members } = await admin
      .from('workspace_members')
      .select('email')
      .eq('workspace_id', workspace_id);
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
        console.error('[notify] awaiting_approval failed:', e);
      }
    }
  }

  return NextResponse.json({ post });
}
