'use client';

import { useState, useMemo } from 'react';
import { Download, Loader2, FileText, Film, ImageIcon } from 'lucide-react';
import Modal from './Modal';
import { cn, fmtBytes, fmtDate, monthLabel } from '@/lib/portal/utils';
import type { Asset, AssetCategory } from '@/lib/portal/types';
import { toast } from 'sonner';

type TypeFilter = 'all' | 'image' | 'video' | 'document';

function typeOf(a: Asset): TypeFilter {
  const t = (a.file_type || '').toLowerCase();
  if (t.startsWith('image/')) return 'image';
  if (t.startsWith('video/')) return 'video';
  return 'document';
}

const categoryColor: Record<AssetCategory, string> = {
  poster: 'bg-purple-400/15 text-purple-200 border-purple-400/30',
  reel: 'bg-pink-400/15 text-pink-200 border-pink-400/30',
  story: 'bg-amber-400/15 text-amber-200 border-amber-400/30',
  document: 'bg-blue-400/15 text-blue-200 border-blue-400/30',
  other: 'bg-white/8 text-neutral-300 border-white/10',
};

export default function LibraryView({
  assets,
  workspaceSlug,
}: {
  assets: Asset[];
  workspaceSlug: string;
}) {
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [preview, setPreview] = useState<Asset | null>(null);
  const [zipping, setZipping] = useState(false);

  const months = useMemo(() => {
    const set = new Set<string>();
    assets.forEach((a) => set.add(a.month_year));
    return Array.from(set).sort().reverse();
  }, [assets]);

  const filtered = useMemo(() => {
    return assets.filter((a) => {
      if (monthFilter !== 'all' && a.month_year !== monthFilter) return false;
      if (typeFilter !== 'all' && typeOf(a) !== typeFilter) return false;
      return true;
    });
  }, [assets, monthFilter, typeFilter]);

  async function downloadAllAsZip() {
    if (monthFilter === 'all') {
      toast.error('Pick a month first');
      return;
    }
    setZipping(true);
    try {
      const res = await fetch(
        `/api/portal/zip?workspace=${encodeURIComponent(workspaceSlug)}&month=${encodeURIComponent(monthFilter)}`
      );
      if (!res.ok) throw new Error('ZIP failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${workspaceSlug}-${monthFilter}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setZipping(false);
    }
  }

  return (
    <div>
      {/* Filter bar */}
      <div className="glass p-4 md:p-5 mb-5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="label">Month</span>
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="input !py-1.5 !px-3 !text-xs !w-auto !rounded-md"
          >
            <option value="all">All months</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {monthLabel(m)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="label">Type</span>
          <div className="flex gap-1">
            {(['all', 'image', 'video', 'document'] as TypeFilter[]).map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={cn(
                  'px-3 py-1 rounded-full text-[11px] font-medium capitalize transition-colors border',
                  typeFilter === t
                    ? 'bg-white/10 text-white border-white/20'
                    : 'text-neutral-400 border-white/5 hover:bg-white/5 hover:text-white'
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-neutral-500 mono">
            {filtered.length} file{filtered.length === 1 ? '' : 's'}
          </span>
          {monthFilter !== 'all' && filtered.length > 0 && (
            <button
              onClick={downloadAllAsZip}
              disabled={zipping}
              className="btn btn-ghost text-xs"
            >
              {zipping ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              ZIP all
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-10 text-center">
          <p className="text-neutral-400 text-sm">Nothing matches these filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {filtered.map((a) => {
            const tt = typeOf(a);
            const TypeIcon = tt === 'image' ? ImageIcon : tt === 'video' ? Film : FileText;
            return (
              <button
                key={a.id}
                onClick={() => setPreview(a)}
                className="glass glass-hover text-left group"
              >
                <div className="aspect-square rounded-t-[23px] overflow-hidden bg-black/30 border-b border-white/5 relative">
                  {tt === 'image' ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.thumbnail_url || a.file_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <TypeIcon className="w-8 h-8 text-neutral-500" strokeWidth={1.5} />
                    </div>
                  )}
                  <span
                    className={cn(
                      'absolute top-2 left-2 pill !px-2 !py-[3px] !text-[10px] border',
                      categoryColor[a.category]
                    )}
                  >
                    {a.category}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-xs font-medium text-neutral-200 truncate">{a.file_name}</p>
                  <p className="text-[11px] text-neutral-500 mono mt-0.5">
                    {fmtBytes(a.file_size_bytes)} · {monthLabel(a.month_year)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Preview modal */}
      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title={preview?.file_name}
        size="xl"
      >
        {preview && (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden bg-black/30 border border-white/5 flex items-center justify-center">
              {typeOf(preview) === 'image' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview.file_url} alt="" className="max-h-[60vh] w-auto object-contain" />
              ) : typeOf(preview) === 'video' ? (
                <video src={preview.file_url} controls className="max-h-[60vh] w-auto" />
              ) : (
                <div className="py-16 px-8 text-center">
                  <FileText className="w-10 h-10 mx-auto text-neutral-500 mb-3" strokeWidth={1.5} />
                  <p className="text-sm text-neutral-400 mb-4">Preview not available.</p>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span className="mono">{fmtBytes(preview.file_size_bytes)}</span>
                <span>{preview.file_type}</span>
                <span>Uploaded {fmtDate(preview.created_at)}</span>
                <span>by {preview.uploaded_by_email}</span>
              </div>
              <a
                href={preview.file_url}
                download={preview.file_name}
                className="btn btn-primary"
              >
                <Download className="w-4 h-4" /> Download
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
