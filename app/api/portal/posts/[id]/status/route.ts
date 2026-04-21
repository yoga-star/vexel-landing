import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, assertWorkspaceMember, logActivity, unauthorized, forbidden, badRequest } from '@/lib/portal/api';
import { sendMail } from '@/lib/portal/email/resend';
import {
  tplPostApproved,
  tplPostChangesRequested,
  tplPostRejected,
  tplPostAwaitingApproval,
} from '@/lib/portal/email/templates';
import type { PostStatus } from '@/lib/portal/types';

const VALID: PostStatus[] = ['draft', 'awaiting_approval', 'changes_requested', 'approved', 'published', 'rejected'];

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();

  const body = await req.json().catch(() => ({}));
  const status = body.status as PostStatus;
  const message = (body.message || '').toString().trim();
  if (!VALID.includes(status)) return badRequest('Invalid status');

  const admin = createAdminClient();
  const { data: post } = await admin
    .from('content_posts')
    .select('*, workspaces(slug, name, primary_color)')
    .eq('id', params.id)
    .maybeSingle();
  if (!post) return badRequest('Post not found');

  const canAccess = await assertWorkspaceMember(post.workspace_id, email);
  if (!canAccess) return forbidden();

  // Client cannot set 'published' or 'draft'; only admin can
  const clientAllowed: PostStatus[] = ['approved', 'rejected', 'changes_requested'];
  if (!isAdmin && !clientAllowed.includes(status)) return forbidden();

  await admin
    .from('content_posts')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', params.id);

  // Save feedback as a comment if changes_requested
  if (status === 'changes_requested' && message) {
    await admin.from('post_comments').insert({
      post_id: params.id,
      author_email: email,
      message,
      is_change_request: true,
    });
  }

  // Activity log
  const label: Record<PostStatus, string> = {
    draft: 'moved a post to draft',
    awaiting_approval: 'sent a post for approval',
    changes_requested: 'requested changes on a post',
    approved: 'approved a post',
    published: 'marked a post as published',
    rejected: 'rejected a post',
  };
  await logActivity({
    workspaceId: post.workspace_id,
    actorEmail: email,
    action: `post_${status}`,
    objectType: 'content_post',
    objectId: params.id,
    description: `${email} ${label[status]}.`,
  });

  // Notifications
  const ws = (post as unknown as { workspaces: { slug: string; name: string; primary_color: string } | null }).workspaces;
  const adminEmail = process.env.ADMIN_EMAIL;
  if (ws && adminEmail) {
    try {
      if (status === 'approved') {
        const tpl = tplPostApproved({
          workspaceName: ws.name,
          workspaceSlug: ws.slug,
          postId: params.id,
          approverEmail: email,
        });
        await sendMail({ to: adminEmail, ...tpl });
      } else if (status === 'changes_requested') {
        const tpl = tplPostChangesRequested({
          workspaceName: ws.name,
          workspaceSlug: ws.slug,
          postId: params.id,
          requesterEmail: email,
          message: message || '(no message provided)',
        });
        await sendMail({ to: adminEmail, ...tpl });
      } else if (status === 'rejected') {
        const tpl = tplPostRejected({
          workspaceName: ws.name,
          workspaceSlug: ws.slug,
          postId: params.id,
          rejectorEmail: email,
        });
        await sendMail({ to: adminEmail, ...tpl });
      } else if (status === 'awaiting_approval') {
        // Notify workspace members
        const { data: members } = await admin
          .from('workspace_members')
          .select('email')
          .eq('workspace_id', post.workspace_id);
        const recipients = (members ?? []).map((m) => m.email);
        if (recipients.length > 0) {
          const tpl = tplPostAwaitingApproval({
            workspaceName: ws.name,
            workspaceSlug: ws.slug,
            postId: params.id,
            caption: post.caption || '',
            scheduledFor: `${post.scheduled_date}${post.scheduled_time ? ' ' + String(post.scheduled_time).slice(0, 5) : ''}`,
            accent: ws.primary_color,
          });
          await sendMail({ to: recipients, ...tpl });
        }
      }
    } catch (e) {
      console.error('[notify] failed but status already changed:', e);
    }
  }

  return NextResponse.json({ ok: true, status });
}
