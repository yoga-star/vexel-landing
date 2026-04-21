import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, badRequest } from '@/lib/portal/api';

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { email: user, isAdmin } = await getAuthContext();
  if (!user) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const email = (body.email || '').toString().trim().toLowerCase();
  if (!email.includes('@')) return badRequest('Invalid email');

  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('id')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) return badRequest('Workspace not found');

  const { data: member, error } = await admin
    .from('workspace_members')
    .insert({ workspace_id: workspace.id, email, role: body.role || 'member' })
    .select('*')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ member });
}

export async function DELETE(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return badRequest('id required');

  const admin = createAdminClient();
  const { error } = await admin.from('workspace_members').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
