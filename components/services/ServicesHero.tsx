'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SplitText from '@/components/ui/SplitText';

export default function ServicesHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);

  return (
    <section
      ref={ref}
      className="relative min-h-[85vh] flex items-center overflow-hidden pt-32 pb-20 bg-brand-white"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-end justify-start pointer-events-none"
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: 'var(--font-clash)',
            fontWeight: 700,
            fontSize: 'clamp(12rem, 32vw, 34rem)',
            lineHeight: 0.82,
            letterSpacing: '-0.06em',
            color: '#f4f4f4',
            whiteSpace: 'nowrap',
            transform: 'translateX(-8%)',
          }}
        >
          SERVICES
        </span>
      </motion.div>

      <div className="vx-container relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="block w-12 h-px bg-brand-orange" />
            <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-muted">
              Services &middot; Pricing &middot; Packages
            </p>
          </motion.div>
          <SplitText
            as="h1"
            className="font-display text-hero text-brand-ink leading-[0.88] tracking-[-0.03em]"
            delay={1.3}
          >
            Every lever you need to grow.
          </SplitText>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.0 }}
            className="mt-10 text-brand-muted text-base md:text-xl leading-relaxed max-w-2xl"
          >
            Transparent pricing. No fluff. Pick a retainer, bolt on a project, or
            build something custom &mdash; we&rsquo;ll make sure every rupee pulls its
            weight.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
