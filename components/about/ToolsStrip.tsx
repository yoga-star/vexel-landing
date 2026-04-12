'use client';

import SplitText from '@/components/ui/SplitText';
import { tools } from '@/lib/data';

export default function ToolsStrip() {
  const rowA = [...tools, ...tools];
  const rowB = [...tools].reverse();
  const rowBDoubled = [...rowB, ...rowB];

  return (
    <section className="relative bg-brand-ink text-brand-white py-24 md:py-36 overflow-hidden">
      <div className="vx-container mb-16 md:mb-20">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
          Our toolkit
        </p>
        <SplitText
          as="h2"
          className="font-display text-display-sm md:text-display text-brand-white leading-[0.95]"
        >
          The tools we trust.
        </SplitText>
      </div>

      <div className="space-y-6 md:space-y-8">
        <div className="marquee-track">
          {rowA.map((t, i) => (
            <span
              key={`a-${i}`}
              className="flex items-center gap-6 md:gap-10 px-4 md:px-6 shrink-0 font-display text-4xl md:text-6xl lg:text-7xl text-brand-white whitespace-nowrap"
            >
              <span className="opacity-80 hover:opacity-100 hover:text-brand-orange transition-colors duration-500">
                {t}
              </span>
              <span className="text-brand-orange text-3xl md:text-4xl">●</span>
            </span>
          ))}
        </div>

        <div
          className="marquee-track"
          style={{ animationDirection: 'reverse', animationDuration: '40s' }}
        >
          {rowBDoubled.map((t, i) => (
            <span
              key={`b-${i}`}
              className="flex items-center gap-6 md:gap-10 px-4 md:px-6 shrink-0 font-display text-4xl md:text-6xl lg:text-7xl whitespace-nowrap"
            >
              <span className="opacity-40 hover:opacity-100 hover:text-brand-orange transition-colors duration-500 italic">
                {t}
              </span>
              <span className="text-brand-orange/40 text-3xl md:text-4xl">●</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
