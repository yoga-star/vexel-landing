'use client';

import RevealOnScroll from '@/components/ui/RevealOnScroll';
import { clients } from '@/lib/data';

export default function ClientLogos() {
  return (
    <section className="bg-brand-white py-20 md:py-28 border-b border-brand-gray-line">
      <div className="vx-container">
        <RevealOnScroll>
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-muted mb-10 md:mb-14 text-center">
            Trusted by forward-thinking brands
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 md:gap-x-10">
            {clients.map((name) => (
              <div
                key={name}
                className="client-logo flex items-center justify-center h-14 md:h-16"
              >
                <span className="font-display text-xl md:text-2xl text-brand-ink leading-none tracking-tight whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
