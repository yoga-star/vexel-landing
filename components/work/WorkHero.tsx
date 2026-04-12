'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SplitText from '@/components/ui/SplitText';

export default function WorkHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);

  return (
    <section
      ref={ref}
      className="relative min-h-[80vh] flex items-end overflow-hidden pt-32 pb-16 md:pb-24 bg-brand-white"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-start justify-end pointer-events-none"
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: 'var(--font-clash)',
            fontWeight: 700,
            fontSize: 'clamp(14rem, 38vw, 40rem)',
            lineHeight: 0.8,
            letterSpacing: '-0.06em',
            color: '#f4f4f4',
            whiteSpace: 'nowrap',
            transform: 'translateX(12%)',
          }}
        >
          WORK
        </span>
      </motion.div>

      <div className="vx-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="block w-12 h-px bg-brand-orange" />
              <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-muted">
                Case Studies &middot; 2024–25
              </p>
            </motion.div>
            <SplitText
              as="h1"
              className="font-display text-hero text-brand-ink leading-[0.88] tracking-[-0.03em]"
              delay={1.3}
            >
              Selected work.
            </SplitText>
          </div>
          <div className="md:col-span-4 md:text-right">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.9 }}
              className="text-brand-muted text-base md:text-lg leading-relaxed max-w-sm md:ml-auto"
            >
              A small slice of the brands, launches and campaigns we&rsquo;ve shaped across
              education, D2C, hospitality, and B2B.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
