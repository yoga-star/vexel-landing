'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SplitText from '@/components/ui/SplitText';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import { addOns } from '@/lib/data';

export default function AddOns() {
  return (
    <section className="relative bg-brand-white py-24 md:py-36">
      <div className="vx-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              One-time add-ons
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
            >
              Bolt-on deliverables.
            </SplitText>
          </div>
          <RevealOnScroll delay={0.2} className="max-w-md">
            <p className="text-brand-muted text-base md:text-lg leading-relaxed">
              Need a one-off brand identity, landing page or UGC drop? Plug these
              in alongside a retainer or buy them standalone.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-gray-line border border-brand-gray-line">
          {addOns.map((a, i) => (
            <motion.a
              key={a.title}
              href="/contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-brand-white p-8 md:p-10 flex flex-col justify-between min-h-[240px] hover:bg-brand-gray-bg transition-colors duration-500"
              data-cursor="hover"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-widest text-brand-muted">
                  Add-on
                </span>
                <ArrowUpRight
                  className="w-5 h-5 text-brand-muted transition-all duration-500 ease-out-expo group-hover:text-brand-orange group-hover:rotate-45"
                  strokeWidth={1.5}
                />
              </div>
              <div className="mt-auto">
                <h3 className="font-display text-2xl md:text-3xl text-brand-ink leading-tight mb-2">
                  {a.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-5">{a.desc}</p>
                <p className="font-display text-2xl text-brand-orange">{a.price}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
