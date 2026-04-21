import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, assertWorkspaceMember, unauthorized, forbidden, badRequest } from '@/lib/portal/api';

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { email } = await getAuthContext();
  if (!email) return unauthorized();

  const { message } = await req.json().catch(() => ({}));
  if (!message || typeof message !== 'string' || !message.trim()) {
    return badRequest('Message required');
  }

  const admin = createAdminClient();
  const { data: post } = await admin
    .from('content_posts')
    .select('workspace_id')
    .eq('id', params.id)
    .maybeSingle();
  if (!post) return badRequest('Post not found');

  const canAccess = await assertWorkspaceMember(post.workspace_id, email);
  if (!canAccess) return forbidden();

  const { data: inserted, error } = await admin
    .from('post_comments')
    .insert({
      post_id: params.id,
      author_email: email,
      message: message.trim(),
      is_change_request: false,
    })
    .select('*')
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ comment: inserted });
}
