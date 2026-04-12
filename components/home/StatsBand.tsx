'use client';

import Counter from '@/components/ui/Counter';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SplitText from '@/components/ui/SplitText';
import { stats } from '@/lib/data';

export default function StatsBand() {
  return (
    <section className="relative bg-brand-black text-brand-white py-24 md:py-36 overflow-hidden">
      {/* Ambient orange glow */}
      <div
        aria-hidden="true"
        className="absolute -top-1/3 -right-1/4 w-[60vw] h-[60vw] rounded-full opacity-20 blur-[140px]"
        style={{ background: '#FF5B1F' }}
      />

      <div className="vx-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end mb-16 md:mb-24">
          <div className="md:col-span-8">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-6">
              By the numbers
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-white leading-[0.95]"
            >
              Small studio, serious receipts.
            </SplitText>
          </div>
          <div className="md:col-span-4">
            <RevealOnScroll delay={0.2}>
              <p className="text-white/60 text-base md:text-lg leading-relaxed">
                We're picky about who we work with — because we measure our work by what it
                does, not what it looks like.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {stats.map((stat, i) => (
            <RevealOnScroll
              key={stat.label}
              delay={0.1 + i * 0.08}
              className="bg-brand-black p-8 md:p-12 flex flex-col justify-between min-h-[220px] md:min-h-[280px] hover:bg-brand-ink transition-colors duration-700"
            >
              <div className="flex items-start gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                <span className="text-xs uppercase tracking-widest text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="mt-auto">
                <div className="font-display text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight">
                  <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <p className="mt-4 text-white/60 text-sm md:text-base">{stat.label}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
