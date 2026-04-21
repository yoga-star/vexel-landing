import Link from 'next/link';
import { requireUser, isAdminEmail } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { redirect } from 'next/navigation';
import SignOutButton from '@/components/portal/SignOutButton';

export default async function PickerPage() {
  const user = await requireUser();
  if (isAdminEmail(user.email)) redirect('/admin');

  const admin = createAdminClient();
  const { data: memberships } = await admin
    .from('workspace_members')
    .select('workspaces(slug, name, primary_color, logo_url)')
    .eq('email', user.email!);

  const workspaces: { slug: string; name: string; primary_color: string; logo_url: string | null }[] =
    memberships
      ?.flatMap((m) => {
        const w = (m as { workspaces: unknown }).workspaces;
        return w ? [w as any] : [];
      })
      .filter(Boolean) ?? [];

  if (workspaces.length === 0) redirect('/no-access');
  if (workspaces.length === 1) redirect(`/portal/${workspaces[0].slug}`);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 fade-in">
      <div className="w-full max-w-xl">
        <p className="label mb-3">Choose a workspace</p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-10">
          Which one today?
        </h1>

        <div className="space-y-3">
          {workspaces.map((w: any) => (
            <Link
              key={w.slug}
              href={`/portal/${w.slug}`}
              className="glass glass-hover p-5 flex items-center gap-4 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center font-semibold text-base"
                style={{
                  background: w.primary_color + '20',
                  border: `1px solid ${w.primary_color}60`,
                  color: '#fff',
                }}
              >
                {w.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-base">{w.name}</p>
                <p className="text-xs text-neutral-500 font-mono">vexelmedia.in/portal/{w.slug}</p>
              </div>
              <span className="text-neutral-500 group-hover:text-neutral-200 transition-colors">→</span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <SignOutButton />
        </div>
      </div>
    </main>
  );
}
