import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar as CalendarIcon, Tag, Film } from 'lucide-react';
import { requireWorkspaceAccess } from '@/lib/portal/auth';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { fmtDate } from '@/lib/portal/utils';
import StatusBadge from '@/components/portal/StatusBadge';
import PostDetailActions from '@/components/portal/PostDetailActions';
import CommentThread from '@/components/portal/CommentThread';
import MediaCarousel from '@/components/portal/MediaCarousel';
import type { ContentPost, PostComment } from '@/lib/portal/types';

export default async function PostDetailPage({
  params,
}: {
  params: { slug: string; id: string };
}) {
  const { workspace, isAdmin, user } = await requireWorkspaceAccess(params.slug);
  const admin = createAdminClient();

  const { data: post } = await admin
    .from('content_posts')
    .select('*')
    .eq('id', params.id)
    .eq('workspace_id', workspace.id)
    .maybeSingle();

  if (!post) notFound();
  const p = post as ContentPost;

  const { data: commentsData } = await admin
    .from('post_comments')
    .select('*')
    .eq('post_id', p.id)
    .order('created_at', { ascending: true });
  const comments = (commentsData ?? []) as PostComment[];

  const hashtags = (p.hashtags || '')
    .split(/[\s,]+/)
    .map((t) => t.replace(/^#/, ''))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href={`/portal/${workspace.slug}/calendar`}
          className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Calendar
        </Link>
        {isAdmin && (
          <Link
            href={`/admin/workspaces/${workspace.slug}/posts/${p.id}/edit`}
            className="btn btn-ghost"
          >
            Edit post
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Left: media */}
        <section className="lg:col-span-7">
          <div className="glass p-3 md:p-4">
            <MediaCarousel urls={p.media_urls} />
          </div>
        </section>

        {/* Right: meta + actions */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <StatusBadge status={p.status} />
              <span className="text-[11px] text-neutral-500 mono uppercase tracking-wide">
                {p.post_type}
              </span>
            </div>

            <div className="space-y-3 text-sm">
              <Row icon={CalendarIcon} label="Scheduled">
                {fmtDate(p.scheduled_date)}
                {p.scheduled_time ? ` · ${p.scheduled_time.slice(0, 5)}` : ''}
              </Row>
              <Row icon={Film} label="Channel">
                <span className="capitalize">{p.channel === 'both' ? 'Instagram + Facebook' : p.channel}</span>
              </Row>
              {hashtags.length > 0 && (
                <Row icon={Tag} label="Hashtags">
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {hashtags.slice(0, 16).map((h) => (
                      <span key={h} className="text-[11px] mono text-neutral-300 bg-white/5 border border-white/5 px-2 py-0.5 rounded-md">
                        #{h}
                      </span>
                    ))}
                    {hashtags.length > 16 && (
                      <span className="text-[11px] text-neutral-500 px-2 py-0.5">
                        +{hashtags.length - 16}
                      </span>
                    )}
                  </div>
                </Row>
              )}
            </div>
          </div>

          {/* Caption */}
          <div className="glass p-6">
            <p className="label mb-3">Caption</p>
            {p.caption ? (
              <p className="text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed">
                {p.caption}
              </p>
            ) : (
              <p className="text-sm text-neutral-500 italic">No caption yet.</p>
            )}
          </div>

          {/* Actions (client approval flow) */}
          <PostDetailActions
            post={p}
            isAdmin={isAdmin}
            workspaceSlug={workspace.slug}
            userEmail={user.email || ''}
          />
        </aside>
      </div>

      {/* Comments */}
      <section className="mt-4">
        <div className="label-row">
          <span className="label">Feedback & notes</span>
        </div>
        <CommentThread
          postId={p.id}
          comments={comments}
          currentEmail={user.email || ''}
        />
      </section>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: any;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-3.5 h-3.5 text-neutral-500 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-neutral-500 mono uppercase tracking-wide mb-0.5">{label}</p>
        <div className="text-neutral-200">{children}</div>
      </div>
    </div>
  );
}
