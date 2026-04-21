import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, badRequest } from '@/lib/portal/api';
import { slugify } from '@/lib/portal/utils';

export async function POST(req: Request) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const name = (body.name || '').toString().trim();
  const slug = slugify((body.slug || '').toString().trim() || name);
  if (!name || !slug) return badRequest('name and slug required');

  const admin = createAdminClient();
  const { data: workspace, error } = await admin
    .from('workspaces')
    .insert({
      slug,
      name,
      primary_color: body.primary_color || '#FF5B1F',
      instagram_handle: body.instagram_handle || null,
      facebook_handle: body.facebook_handle || null,
      website_url: body.website_url || null,
      logo_url: body.logo_url || null,
    })
    .select('*')
    .single();

  if (error) {
    const msg = error.code === '23505' ? 'A workspace with that slug already exists' : error.message;
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  const members = Array.isArray(body.members) ? body.members : [];
  if (members.length > 0) {
    const rows = members
      .filter((m: string) => typeof m === 'string' && m.includes('@'))
      .map((m: string) => ({ workspace_id: workspace.id, email: m.toLowerCase(), role: 'member' }));
    if (rows.length > 0) await admin.from('workspace_members').insert(rows);
  }

  return NextResponse.json({ workspace });
}
