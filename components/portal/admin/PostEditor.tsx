'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useDropzone } from 'react-dropzone';
import imageCompression from 'browser-image-compression';
import { Loader2, Upload, X, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ymd } from '@/lib/portal/utils';
import type { ContentPost, PostChannel, PostType, PostStatus } from '@/lib/portal/types';

export default function PostEditor({
  workspaceSlug,
  workspaceId,
  initial,
}: {
  workspaceSlug: string;
  workspaceId: string;
  initial?: ContentPost;
}) {
  const router = useRouter();
  const isEdit = !!initial;
  const [scheduledDate, setScheduledDate] = useState(initial?.scheduled_date || ymd(new Date()));
  const [scheduledTime, setScheduledTime] = useState(initial?.scheduled_time?.slice(0, 5) || '10:00');
  const [channel, setChannel] = useState<PostChannel>(initial?.channel || 'instagram');
  const [postType, setPostType] = useState<PostType>(initial?.post_type || 'post');
  const [caption, setCaption] = useState(initial?.caption || '');
  const [hashtags, setHashtags] = useState(initial?.hashtags || '');
  const [mediaUrls, setMediaUrls] = useState<string[]>(initial?.media_urls || []);
  const [status, setStatus] = useState<PostStatus>(initial?.status || 'draft');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [], 'video/*': [] },
    maxSize: 50 * 1024 * 1024,
    onDrop: async (files) => {
      if (files.length === 0) return;
      setUploading(true);
      try {
        const urls: string[] = [];
        for (const f of files) {
          let toUpload: File = f;
          if (f.type.startsWith('image/') && f.size > 1_000_000) {
            const compressed = await imageCompression(f, {
              maxSizeMB: 1.5,
              maxWidthOrHeight: 2000,
              useWebWorker: true,
            });
            toUpload = new File([compressed], f.name, { type: compressed.type });
          }
          const form = new FormData();
          form.append('file', toUpload);
          form.append('path', `posts/${workspaceSlug}`);
          const res = await fetch('/api/portal/upload', { method: 'POST', body: form });
          if (!res.ok) throw new Error('Upload failed');
          const { url } = await res.json();
          urls.push(url);
        }
        setMediaUrls([...mediaUrls, ...urls]);
        toast.success(`Uploaded ${urls.length} file${urls.length === 1 ? '' : 's'}`);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : 'Upload failed');
      } finally {
        setUploading(false);
      }
    },
  });

  function removeMedia(url: string) {
    setMediaUrls(mediaUrls.filter((u) => u !== url));
  }

  async function save(e: FormEvent, desiredStatus?: PostStatus) {
    e.preventDefault();
    const payload = {
      workspace_id: workspaceId,
      scheduled_date: scheduledDate,
      scheduled_time: scheduledTime || null,
      channel,
      post_type: postType,
      caption,
      hashtags,
      media_urls: mediaUrls,
      status: desiredStatus || status,
    };
    setSaving(true);
    try {
      const res = await fetch(
        isEdit ? `/api/portal/posts/${initial.id}` : `/api/portal/posts`,
        {
          method: isEdit ? 'PATCH' : 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || 'Failed');
      }
      const data = await res.json();
      toast.success(desiredStatus === 'awaiting_approval' ? 'Sent for approval' : 'Saved');
      if (!isEdit) router.push(`/portal/${workspaceSlug}/posts/${data.post.id}`);
      else router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!initial) return;
    if (!confirm('Delete this post? This cannot be undone.')) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/portal/posts/${initial.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed');
      toast.success('Deleted');
      router.push(`/portal/${workspaceSlug}/calendar`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
      setSaving(false);
    }
  }

  return (
    <form onSubmit={(e) => save(e)} className="space-y-6">
      {/* Media */}
      <div className="glass p-6">
        <p className="label mb-4">Media</p>
        {mediaUrls.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-4">
            {mediaUrls.map((u) => (
              <div
                key={u}
                className="relative w-24 h-24 rounded-lg overflow-hidden border border-white/10 bg-black/30"
              >
                {/\.(mp4|mov|webm)(\?|$)/i.test(u) ? (
                  <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">MP4</div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={u} alt="" className="w-full h-full object-cover" />
                )}
                <button
                  type="button"
                  onClick={() => removeMedia(u)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 backdrop-blur-sm flex items-center justify-center hover:bg-red-500/80"
                  aria-label="Remove"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          {...getRootProps()}
          className={`rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-[rgba(255,91,31,0.7)] bg-[rgba(255,91,31,0.05)]' : 'border-white/15 hover:border-white/30'
          }`}
        >
          <input {...getInputProps()} />
          {uploading ? (
            <div className="flex items-center justify-center gap-2 text-sm text-neutral-300">
              <Loader2 className="w-4 h-4 animate-spin" /> Uploading…
            </div>
          ) : (
            <>
              <Upload className="w-6 h-6 mx-auto text-neutral-500 mb-2" strokeWidth={1.5} />
              <p className="text-sm text-neutral-300">Drop files here or click to browse</p>
              <p className="text-xs text-neutral-500 mt-1">
                Images auto-compressed · 50MB max per file
              </p>
            </>
          )}
        </div>
      </div>

      {/* Caption & hashtags */}
      <div className="glass p-6 space-y-4">
        <div>
          <label className="label mb-2 block">Caption</label>
          <textarea
            className="input"
            rows={6}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
        </div>
        <div>
          <label className="label mb-2 block">Hashtags</label>
          <textarea
            className="input"
            rows={2}
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="#brand #launch #bengaluru"
          />
        </div>
      </div>

      {/* Scheduling */}
      <div className="glass p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label mb-2 block">Date</label>
          <input type="date" className="input" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} required />
        </div>
        <div>
          <label className="label mb-2 block">Time (IST)</label>
          <input type="time" className="input" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} />
        </div>
        <div>
          <label className="label mb-2 block">Channel</label>
          <select className="input" value={channel} onChange={(e) => setChannel(e.target.value as PostChannel)}>
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
            <option value="both">Both</option>
          </select>
        </div>
        <div>
          <label className="label mb-2 block">Type</label>
          <select className="input" value={postType} onChange={(e) => setPostType(e.target.value as PostType)}>
            <option value="post">Post</option>
            <option value="carousel">Carousel</option>
            <option value="reel">Reel</option>
            <option value="story">Story</option>
          </select>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {isEdit ? (
          <button type="button" onClick={onDelete} className="btn btn-danger" disabled={saving}>
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        ) : <span />}
        <div className="flex gap-2">
          <button type="submit" disabled={saving} className="btn btn-ghost">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Save as draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={(e) => save(e as any, 'awaiting_approval')}
            className="btn btn-primary"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            Save & send for approval
          </button>
        </div>
      </div>
    </form>
  );
}
