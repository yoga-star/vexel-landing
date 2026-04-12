'use client';

import { marqueeItems } from '@/lib/data';

export default function TickerStrip() {
  // Duplicate the list so the CSS keyframe can translate -50% for a seamless loop
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Services ticker"
      className="bg-brand-orange text-brand-white py-6 md:py-8 overflow-hidden border-y border-brand-orange-hover/30"
    >
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 md:gap-16 px-5 md:px-8 shrink-0 font-display text-3xl md:text-5xl lg:text-6xl tracking-tight whitespace-nowrap"
          >
            {item}
            <span className="text-brand-white/60 text-2xl md:text-3xl">●</span>
          </span>
        ))}
      </div>
    </section>
  );
}
