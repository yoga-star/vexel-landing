'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SplitText from '@/components/ui/SplitText';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import { founder } from '@/lib/data';
import { images } from '@/lib/images';

export default function Founder() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['15%', '-15%']);

  return (
    <section ref={ref} className="relative bg-brand-white py-24 md:py-36 overflow-hidden">
      <div className="vx-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-6 order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              Meet the founder
            </p>
            <h2 className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]">
              <SplitText as="span" className="inline-block">
                {founder.name}
              </SplitText>
              <span className="text-brand-orange">.</span>
            </h2>
            <RevealOnScroll delay={0.2}>
              <p className="mt-5 text-xs uppercase tracking-[0.25em] text-brand-muted">
                {founder.role}
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <p className="mt-8 text-base md:text-lg text-brand-muted leading-relaxed max-w-xl">
                {founder.bio}
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.4}>
              <div className="mt-10 pt-8 border-t border-brand-gray-line flex flex-wrap gap-10">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-brand-muted mb-1">
                    Speaks
                  </p>
                  <p className="font-display text-xl">Design &middot; Ads</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-brand-muted mb-1">
                    Writes
                  </p>
                  <p className="font-display text-xl">Strategy briefs</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-brand-muted mb-1">
                    Obsesses over
                  </p>
                  <p className="font-display text-xl">Kerning</p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 order-1 md:order-2"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-ink">
              <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
                <Image
                  src={images.founderPortrait}
                  alt={`${founder.name}, ${founder.role} of Vexel Media`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-brand-white">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">
                    Founder
                  </p>
                  <p className="font-display text-2xl">{founder.name}</p>
                </div>
                <p className="text-xs uppercase tracking-widest text-white/60">
                  Bengaluru &middot; 2024
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
