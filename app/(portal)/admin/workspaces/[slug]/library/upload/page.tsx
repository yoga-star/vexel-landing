import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import LibraryUploader from '@/components/portal/admin/LibraryUploader';

export default async function LibraryUploadPage({ params }: { params: { slug: string } }) {
  await requireAdmin();
  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) notFound();

  return (
    <div className="max-w-3xl">
      <Link
        href={`/admin/workspaces/${params.slug}`}
        className="text-xs text-neutral-500 mono hover:text-neutral-300"
      >
        ← Back to {workspace.name}
      </Link>
      <h1 className="text-3xl font-extrabold tracking-tight mt-3 mb-2">Upload assets</h1>
      <p className="text-sm text-neutral-400 mb-6">
        Drop the finals. Clients can preview + download from their Library page, and get an email notification once you save.
      </p>
      <LibraryUploader workspaceSlug={params.slug} workspaceId={workspace.id} />
    </div>
  );
}
