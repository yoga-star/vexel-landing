'use client';

import MagneticButton from '@/components/ui/MagneticButton';
import SplitText from '@/components/ui/SplitText';

export default function WorkCta() {
  return (
    <section className="relative bg-brand-ink text-brand-white overflow-hidden py-24 md:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 26px)',
        }}
      />
      <div className="vx-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-6">
              Next case study
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-white leading-[0.95]"
            >
              Your brand could be next.
            </SplitText>
          </div>
          <div className="md:col-span-4 md:text-right">
            <MagneticButton href="/contact" variant="primary" size="lg">
              Start a project →
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
