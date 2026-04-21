import { requireWorkspaceAccess } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import CalendarView from '@/components/portal/CalendarView';

export default async function CalendarPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { ym?: string };
}) {
  const { workspace, isAdmin } = await requireWorkspaceAccess(params.slug);
  const admin = createAdminClient();

  // Parse ?ym=YYYY-MM or default to current
  const now = new Date();
  const defaultYm = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const ym = /^\d{4}-\d{2}$/.test(searchParams?.ym || '') ? searchParams!.ym! : defaultYm;
  const [yearStr, monthStr] = ym.split('-');
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10) - 1;

  const first = new Date(Date.UTC(year, month, 1));
  const last = new Date(Date.UTC(year, month + 1, 0));
  const firstStr = first.toISOString().slice(0, 10);
  const lastStr = last.toISOString().slice(0, 10);

  const { data: posts } = await admin
    .from('content_posts')
    .select('id, scheduled_date, scheduled_time, channel, post_type, caption, status, media_urls')
    .eq('workspace_id', workspace.id)
    .gte('scheduled_date', firstStr)
    .lte('scheduled_date', lastStr)
    .order('scheduled_date', { ascending: true });

  return (
    <CalendarView
      workspaceSlug={workspace.slug}
      accent={workspace.primary_color}
      year={year}
      month={month}
      posts={posts ?? []}
      isAdmin={isAdmin}
    />
  );
}
