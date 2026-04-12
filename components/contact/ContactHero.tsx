'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SplitText from '@/components/ui/SplitText';

export default function ContactHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);

  return (
    <section
      ref={ref}
      className="relative min-h-[70vh] flex items-center overflow-hidden pt-32 pb-16 bg-brand-white"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-bold"
          style={{
            fontSize: 'clamp(14rem, 42vw, 44rem)',
            lineHeight: 0.8,
            letterSpacing: '-0.06em',
            whiteSpace: 'nowrap',
            WebkitTextStroke: '2px #f4f4f4',
            color: 'transparent',
          }}
        >
          HELLO
        </span>
      </motion.div>

      <div className="vx-container relative z-10 text-center">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="block w-12 h-px bg-brand-orange" />
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-muted">
            Say hi
          </p>
          <span className="block w-12 h-px bg-brand-orange" />
        </motion.div>
        <SplitText
          as="h1"
          className="font-display text-hero text-brand-ink leading-[0.85] tracking-[-0.04em]"
          delay={1.3}
        >
          Let&rsquo;s talk.
        </SplitText>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.9 }}
          className="mt-10 text-brand-muted text-base md:text-xl leading-relaxed max-w-xl mx-auto"
        >
          Tell us a bit about your brand and where you want to take it.
          We&rsquo;ll reply within one working day &mdash; usually the same day.
        </motion.p>
      </div>
    </section>
  );
}
