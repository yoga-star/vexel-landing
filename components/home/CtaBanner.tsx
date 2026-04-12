'use client';

import MagneticButton from '@/components/ui/MagneticButton';
import SplitText from '@/components/ui/SplitText';

export default function CtaBanner() {
  return (
    <section className="relative bg-brand-orange text-brand-white overflow-hidden py-24 md:py-36 lg:py-44">
      {/* Diagonal accent lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 24px)',
        }}
      />

      <div className="vx-container relative z-10 text-center">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-brand-white/70 mb-8">
          Ready when you are
        </p>

        <SplitText
          as="h2"
          className="font-display text-display-sm md:text-display lg:text-hero text-brand-white leading-[0.9] max-w-[18ch] mx-auto"
        >
          Let's build something unforgettable.
        </SplitText>

        <div className="mt-12 md:mt-16 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="/contact" variant="white" size="lg">
            Start a project →
          </MagneticButton>
          <a
            href="mailto:hello@vexelmedia.in"
            className="inline-flex items-center gap-2 text-brand-white hover:opacity-80 transition-opacity underline underline-offset-4 decoration-brand-white/40 hover:decoration-brand-white text-base md:text-lg"
            data-cursor="hover"
          >
            or email hello@vexelmedia.in
          </a>
        </div>
      </div>
    </section>
  );
}
