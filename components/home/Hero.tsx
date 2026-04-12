'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import MagneticButton from '@/components/ui/MagneticButton';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgTextY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const h1Variants = {
    hidden: { y: '110%' },
    visible: (i: number) => ({
      y: '0%',
      transition: {
        duration: 1.1,
        delay: 1.1 + i * 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const subVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: 1.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay: 2.05, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-32 pb-20 md:pb-28"
    >
      {/* Background VEXEL wordmark */}
      <motion.div
        style={{ y: bgTextY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <span className="hero-bg-text">VEXEL</span>
      </motion.div>

      <motion.div
        style={{ y: foregroundY, opacity: fadeOut }}
        className="vx-container relative z-10"
      >
        <div className="mb-8 md:mb-14 flex items-center gap-3">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="block w-12 h-px bg-brand-orange origin-left"
          />
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-muted"
          >
            Creative Studio · Bengaluru
          </motion.p>
        </div>

        <h1 className="font-display text-hero leading-[0.88] tracking-[-0.03em] text-brand-ink max-w-[16ch]">
          <span className="block overflow-hidden">
            <motion.span
              className="block will-change-transform"
              custom={0}
              variants={h1Variants}
              initial="hidden"
              animate="visible"
            >
              Design-first
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block will-change-transform italic text-brand-orange"
              custom={1}
              variants={h1Variants}
              initial="hidden"
              animate="visible"
              style={{ fontStyle: 'italic' }}
            >
              growth{' '}
              <span className="not-italic text-brand-ink">for</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block will-change-transform"
              custom={2}
              variants={h1Variants}
              initial="hidden"
              animate="visible"
            >
              modern brands.
            </motion.span>
          </span>
        </h1>

        <motion.p
          variants={subVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 md:mt-12 text-brand-muted max-w-xl text-lg md:text-xl leading-relaxed"
        >
          We blend bold design, performance marketing, and AI to scale ambitious
          businesses — from first impression to final conversion.
        </motion.p>

        <motion.div
          variants={ctaVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 md:mt-14 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="/contact" variant="primary" size="lg">
            Start a project →
          </MagneticButton>
          <MagneticButton href="/work" variant="outline" size="lg">
            See our work
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        style={{ opacity: fadeOut }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:right-10 md:translate-x-0 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-brand-muted"
      >
        <span className="hidden md:inline">Scroll to explore</span>
        <ArrowDown className="w-4 h-4 animate-bounce" strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}
