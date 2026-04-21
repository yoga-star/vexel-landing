'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useDropzone } from 'react-dropzone';
import imageCompression from 'browser-image-compression';
import { Loader2, Upload, X, FileIcon } from 'lucide-react';
import { toast } from 'sonner';
import { fmtBytes, monthKey, monthLabel } from '@/lib/portal/utils';
import type { AssetCategory } from '@/lib/portal/types';

interface Pending {
  file: File;
  progress: number;
  uploaded: boolean;
  url?: string;
  thumb?: string;
  error?: string;
}

export default function LibraryUploader({
  workspaceSlug,
  workspaceId,
}: {
  workspaceSlug: string;
  workspaceId: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState<Pending[]>([]);
  const now = new Date();
  const [category, setCategory] = useState<AssetCategory>('poster');
  const [monthYear, setMonthYear] = useState(monthKey(now));
  const [saving, setSaving] = useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (files) => {
      const mapped: Pending[] = files.map((f) => ({ file: f, progress: 0, uploaded: false }));
      setPending((prev) => [...prev, ...mapped]);
      void uploadBatch(mapped);
    },
  });

  async function uploadBatch(items: Pending[]) {
    for (const item of items) {
      try {
        let toUpload: File = item.file;
        if (item.file.type.startsWith('image/') && item.file.size > 1_500_000) {
          const compressed = await imageCompression(item.file, {
            maxSizeMB: 2,
            maxWidthOrHeight: 2400,
            useWebWorker: true,
          });
          toUpload = new File([compressed], item.file.name, { type: compressed.type });
        }
        const form = new FormData();
        form.append('file', toUpload);
        form.append('path', `${workspaceSlug}/${monthYear}`);
        const res = await fetch('/api/portal/upload', { method: 'POST', body: form });
        if (!res.ok) throw new Error('Upload failed');
        const { url } = await res.json();
        setPending((prev) =>
          prev.map((p) => (p.file === item.file ? { ...p, uploaded: true, url, progress: 100 } : p))
        );
      } catch (e) {
        setPending((prev) =>
          prev.map((p) => (p.file === item.file ? { ...p, error: e instanceof Error ? e.message : 'Failed' } : p))
        );
      }
    }
  }

  function remove(index: number) {
    setPending((prev) => prev.filter((_, i) => i !== index));
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    const uploaded = pending.filter((p) => p.uploaded && p.url);
    if (uploaded.length === 0) {
      toast.error('Nothing uploaded yet');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/portal/workspaces/${workspaceSlug}/assets`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          assets: uploaded.map((p) => ({
            file_name: p.file.name,
            file_url: p.url,
            file_type: p.file.type || 'application/octet-stream',
            file_size_bytes: p.file.size,
            category,
            month_year: monthYear,
          })),
        }),
      });
      if (!res.ok) throw new Error('Save failed');
      toast.success(`Saved ${uploaded.length} file${uploaded.length === 1 ? '' : 's'} to library`);
      router.push(`/portal/${workspaceSlug}/library`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
      setSaving(false);
    }
  }

  const monthOptions = [monthKey(now)];
  for (let i = 1; i <= 5; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthOptions.push(monthKey(d));
  }

  return (
    <form onSubmit={save} className="space-y-5">
      <div className="glass p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label mb-2 block">Category</label>
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value as AssetCategory)}>
            <option value="poster">Poster</option>
            <option value="reel">Reel</option>
            <option value="story">Story</option>
            <option value="document">Document</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="label mb-2 block">Month</label>
          <select className="input" value={monthYear} onChange={(e) => setMonthYear(e.target.value)}>
            {monthOptions.map((m) => (
              <option key={m} value={m}>
                {monthLabel(m)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        {...getRootProps()}
        className={`glass rounded-xl border-2 border-dashed p-10 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-[rgba(255,91,31,0.7)] bg-[rgba(255,91,31,0.05)]' : 'border-white/15 hover:border-white/30'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="w-7 h-7 mx-auto text-neutral-400 mb-2" strokeWidth={1.5} />
        <p className="text-sm text-neutral-300">Drop files here or click to browse</p>
        <p className="text-xs text-neutral-500 mt-1">
          Any file type. Images auto-compressed over 1.5MB.
        </p>
      </div>

      {pending.length > 0 && (
        <div className="glass p-4 space-y-2">
          {pending.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-black/30 border border-white/5 flex items-center justify-center flex-shrink-0">
                {p.file.type.startsWith('image/') && p.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.url} alt="" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <FileIcon className="w-4 h-4 text-neutral-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{p.file.name}</p>
                <p className="text-[11px] text-neutral-500 mono">
                  {fmtBytes(p.file.size)} · {p.uploaded ? 'Uploaded' : p.error ? `Error: ${p.error}` : 'Uploading…'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => remove(i)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:text-red-300 hover:bg-red-500/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-end border-t border-white/5 pt-4">
        <button
          type="submit"
          disabled={saving || pending.filter((p) => p.uploaded).length === 0}
          className="btn btn-primary"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Save to library
        </button>
      </div>
    </form>
  );
}
