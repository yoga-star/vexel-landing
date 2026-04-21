import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import PostEditor from '@/components/portal/admin/PostEditor';
import type { ContentPost } from '@/lib/portal/types';

export default async function EditPostPage({
  params,
}: {
  params: { slug: string; id: string };
}) {
  await requireAdmin();
  const admin = createAdminClient();

  const { data: workspace } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', params.slug)
    .maybeSingle();
  if (!workspace) notFound();

  const { data: post } = await admin
    .from('content_posts')
    .select('*')
    .eq('id', params.id)
    .eq('workspace_id', workspace.id)
    .maybeSingle();
  if (!post) notFound();

  return (
    <div className="max-w-3xl">
      <Link href={`/portal/${params.slug}/posts/${params.id}`} className="text-xs text-neutral-500 mono hover:text-neutral-300">
        ← Back to post
      </Link>
      <h1 className="text-3xl font-extrabold tracking-tight mt-3 mb-6">Edit post</h1>
      <PostEditor
        workspaceSlug={params.slug}
        workspaceId={workspace.id}
        initial={post as ContentPost}
      />
    </div>
  );
}
