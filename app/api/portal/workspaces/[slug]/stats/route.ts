import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, logActivity } from '@/lib/portal/api';

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const body = await req.json().catch(() => ({}));
  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('id')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) return NextResponse.json({ error: 'Workspace not found' }, { status: 404 });

  const payload = {
    workspace_id: workspace.id,
    recorded_for_week_starting: body.recorded_for_week_starting,
    instagram_followers: body.instagram_followers ?? null,
    instagram_growth_weekly: body.instagram_growth_weekly ?? null,
    facebook_followers: body.facebook_followers ?? null,
    website_visitors: body.website_visitors ?? null,
    top_post_url: body.top_post_url || null,
    top_post_reach: body.top_post_reach ?? null,
    top_post_thumbnail_url: body.top_post_thumbnail_url || null,
    notes: body.notes || null,
    recorded_at: new Date().toISOString(),
  };

  const { data: stats, error } = await admin
    .from('channel_stats')
    .upsert(payload, { onConflict: 'workspace_id,recorded_for_week_starting' })
    .select('*')
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await logActivity({
    workspaceId: workspace.id,
    actorEmail: email,
    action: 'stats_updated',
    description: `Weekly stats updated for ${payload.recorded_for_week_starting}.`,
  });

  return NextResponse.json({ stats });
}
