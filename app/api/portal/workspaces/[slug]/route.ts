import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden } from '@/lib/portal/api';

export async function PATCH(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const allowed = ['name', 'primary_color', 'instagram_handle', 'facebook_handle', 'website_url', 'logo_url'];
  const update: any = {};
  for (const k of allowed) if (k in body) update[k] = body[k];

  const admin = createAdminClient();
  const { data: workspace, error } = await admin
    .from('workspaces')
    .update(update)
    .eq('slug', params.slug)
    .select('*')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ workspace });
}

export async function DELETE(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const admin = createAdminClient();
  const { error } = await admin.from('workspaces').delete().eq('slug', params.slug);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
