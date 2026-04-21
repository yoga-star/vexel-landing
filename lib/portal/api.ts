import { NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/portal/supabase/server';
import { isAdminEmail } from '@/lib/portal/auth';

export async function getAuthContext() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return {
    user,
    email: user?.email?.toLowerCase() || null,
    isAdmin: isAdminEmail(user?.email),
  };
}

export async function assertWorkspaceMember(workspaceId: string, email: string | null) {
  if (!email) return false;
  if (isAdminEmail(email)) return true;
  const admin = createAdminClient();
  const { data } = await admin
    .from('workspace_members')
    .select('id')
    .eq('workspace_id', workspaceId)
    .eq('email', email)
    .maybeSingle();
  return !!data;
}

export function unauthorized(message = 'Unauthorized') {
  return NextResponse.json({ error: message }, { status: 401 });
}
export function forbidden(message = 'Forbidden') {
  return NextResponse.json({ error: message }, { status: 403 });
}
export function badRequest(message = 'Bad request') {
  return NextResponse.json({ error: message }, { status: 400 });
}
export function notFound(message = 'Not found') {
  return NextResponse.json({ error: message }, { status: 404 });
}

export async function logActivity(opts: {
  workspaceId: string;
  actorEmail: string;
  action: string;
  objectType?: string;
  objectId?: string;
  description?: string;
}) {
  try {
    const admin = createAdminClient();
    await admin.from('activity_log').insert({
      workspace_id: opts.workspaceId,
      actor_email: opts.actorEmail,
      action: opts.action,
      object_type: opts.objectType || null,
      object_id: opts.objectId || null,
      description: opts.description || null,
    });
  } catch (e) {
    console.error('[activity_log] insert failed:', e);
  }
}
