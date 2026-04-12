'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SplitText from '@/components/ui/SplitText';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import { images } from '@/lib/images';

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  return (
    <section ref={ref} className="relative bg-brand-white py-24 md:py-36">
      <div className="vx-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          <div className="md:col-span-5 md:sticky md:top-32">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              Our story
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
            >
              A studio for people who care.
            </SplitText>
          </div>

          <div className="md:col-span-7 space-y-8 text-brand-ink">
            <RevealOnScroll>
              <p className="text-lg md:text-xl leading-relaxed">
                <span className="float-left font-display text-6xl md:text-7xl leading-[0.8] mr-3 mt-1 text-brand-orange">
                  V
                </span>
                exel Media started in 2024 with a simple idea &mdash; that design and
                performance shouldn&rsquo;t live on opposite sides of the building.
                Agencies were either pretty or profitable, rarely both. We wanted
                to fix that.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <p className="text-base md:text-lg leading-relaxed text-brand-muted">
                We blend editorial design sensibility with the measurement rigour
                of a performance shop. Brands hire us when they&rsquo;re tired of
                deliverables that look good in decks but do nothing on a P&amp;L.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <p className="text-base md:text-lg leading-relaxed text-brand-muted">
                We stay small on purpose. Every project runs through a senior
                designer, a strategist, and a paid-media lead &mdash; so there&rsquo;s no
                telephone game, no junior-only execution, and no surprises.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <div className="pt-6 flex flex-wrap gap-6 md:gap-12 text-sm text-brand-muted">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] mb-1">Founded</p>
                  <p className="text-brand-ink font-display text-2xl">2024</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] mb-1">Based in</p>
                  <p className="text-brand-ink font-display text-2xl">Bengaluru, IN</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] mb-1">Team size</p>
                  <p className="text-brand-ink font-display text-2xl">6 &amp; counting</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Parallax image strip */}
        <RevealOnScroll delay={0.2}>
          <div className="mt-24 md:mt-36 relative overflow-hidden rounded-3xl aspect-[21/9] bg-brand-ink">
            <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
              <Image
                src={images.aboutTeam}
                alt="The Vexel Media team at work"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
