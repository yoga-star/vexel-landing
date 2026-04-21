import { requireWorkspaceAccess } from '@/lib/portal/auth';
import WorkspaceNav from '@/components/portal/WorkspaceNav';
import AccentProvider from '@/components/portal/AccentProvider';

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const { user, workspace, isAdmin } = await requireWorkspaceAccess(params.slug);

  return (
    <AccentProvider color={workspace.primary_color || '#FF5B1F'}>
      <WorkspaceNav workspace={workspace} email={user.email || ''} isAdmin={isAdmin} />
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-10 fade-in">
        {children}
      </main>
    </AccentProvider>
  );
}
