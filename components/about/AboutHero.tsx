'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import SplitText from '@/components/ui/SplitText';
import { images } from '@/lib/images';

export default function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] flex items-end pb-16 md:pb-24 pt-32 overflow-hidden bg-brand-white"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: 'var(--font-clash)',
            fontWeight: 700,
            fontSize: 'clamp(11rem, 28vw, 28rem)',
            lineHeight: 0.85,
            letterSpacing: '-0.06em',
            color: '#f4f4f4',
            whiteSpace: 'nowrap',
          }}
        >
          ABOUT
        </span>
      </motion.div>

      <div className="vx-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="block w-12 h-px bg-brand-orange" />
              <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-muted">
                A studio from Bengaluru
              </p>
            </motion.div>
            <SplitText
              as="h1"
              className="font-display text-hero text-brand-ink leading-[0.88] tracking-[-0.03em]"
              delay={1.3}
            >
              Built on craft and curiosity.
            </SplitText>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-brand-ink">
              <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
                <Image
                  src={images.aboutStudio}
                  alt="Vexel Media studio — a creative workspace in Bengaluru"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
