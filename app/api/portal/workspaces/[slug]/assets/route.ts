import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, badRequest, logActivity } from '@/lib/portal/api';
import { sendMail } from '@/lib/portal/email/resend';
import { tplAssetUploaded } from '@/lib/portal/email/templates';

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const assets = Array.isArray(body.assets) ? body.assets : [];
  if (assets.length === 0) return badRequest('No assets to save');

  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('id, name, slug')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) return NextResponse.json({ error: 'Workspace not found' }, { status: 404 });

  const rows = assets.map((a: any) => ({
    workspace_id: workspace.id,
    file_name: a.file_name,
    file_url: a.file_url,
    file_type: a.file_type || 'application/octet-stream',
    file_size_bytes: a.file_size_bytes || 0,
    category: a.category || 'other',
    month_year: a.month_year,
    thumbnail_url: a.thumbnail_url || a.file_url,
    uploaded_by_email: email,
  }));

  const { data: inserted, error } = await admin.from('assets').insert(rows).select('*');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await logActivity({
    workspaceId: workspace.id,
    actorEmail: email,
    action: 'assets_uploaded',
    description: `${rows.length} file${rows.length === 1 ? '' : 's'} added to the library.`,
  });

  // Notify members
  const { data: members } = await admin
    .from('workspace_members')
    .select('email')
    .eq('workspace_id', workspace.id);
  if (members && members.length > 0) {
    try {
      const tpl = tplAssetUploaded({
        workspaceName: workspace.name,
        workspaceSlug: workspace.slug,
        count: rows.length,
      });
      await sendMail({ to: members.map((m) => m.email), ...tpl });
    } catch (e) {
      console.error('[notify] assets_uploaded failed:', e);
    }
  }

  return NextResponse.json({ assets: inserted });
}
