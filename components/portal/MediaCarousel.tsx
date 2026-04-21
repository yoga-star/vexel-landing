'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import { cn } from '@/lib/portal/utils';

export default function MediaCarousel({ urls }: { urls: string[] }) {
  const [idx, setIdx] = useState(0);

  if (!urls || urls.length === 0) {
    return (
      <div className="aspect-[4/5] w-full rounded-2xl border border-white/5 bg-white/[0.02] flex flex-col items-center justify-center text-neutral-500 gap-2">
        <ImageOff className="w-8 h-8" strokeWidth={1.5} />
        <p className="text-sm">No media yet</p>
      </div>
    );
  }

  const url = urls[idx];
  const isVideo = /\.(mp4|mov|webm)(\?|$)/i.test(url);

  return (
    <div>
      <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-black/30 border border-white/5">
        {isVideo ? (
          <video src={url} controls className="w-full h-full object-contain" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" className="w-full h-full object-contain" />
        )}

        {urls.length > 1 && (
          <>
            <button
              onClick={() => setIdx((i) => (i === 0 ? urls.length - 1 : i - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/70"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIdx((i) => (i + 1) % urls.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-black/70"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
              {urls.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={cn(
                    'w-1.5 h-1.5 rounded-full transition-all',
                    i === idx ? 'bg-white w-4' : 'bg-white/40'
                  )}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {urls.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
          {urls.map((u, i) => (
            <button
              key={u}
              onClick={() => setIdx(i)}
              className={cn(
                'relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors',
                i === idx ? 'border-[rgba(255,91,31,0.7)]' : 'border-transparent hover:border-white/20'
              )}
            >
              {/\.(mp4|mov|webm)(\?|$)/i.test(u) ? (
                <div className="w-full h-full bg-black flex items-center justify-center text-xs text-neutral-400">MP4</div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={u} alt="" className="w-full h-full object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
