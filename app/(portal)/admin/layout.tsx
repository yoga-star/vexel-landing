import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import AdminNav from '@/components/portal/AdminNav';

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug?: string };
}) {
  const user = await requireAdmin();
  const admin = createAdminClient();
  const { data: workspaces } = await admin
    .from('workspaces')
    .select('slug, name, primary_color')
    .order('name', { ascending: true });

  return (
    <>
      <AdminNav
        email={user.email || ''}
        workspaces={workspaces ?? []}
        currentSlug={params.slug}
      />
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-10 fade-in">
        {children}
      </main>
    </>
  );
}
