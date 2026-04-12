'use client';

import { motion } from 'framer-motion';
import SplitText from '@/components/ui/SplitText';
import { values } from '@/lib/data';

export default function Values() {
  return (
    <section className="relative bg-brand-gray-bg py-24 md:py-36 overflow-hidden">
      <div className="vx-container">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
            What we believe
          </p>
          <SplitText
            as="h2"
            className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
          >
            Four words we live by.
          </SplitText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -1 : 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-8 md:p-10 bg-brand-white border border-brand-gray-line rounded-3xl hover:bg-brand-ink hover:text-brand-white transition-colors duration-700"
            >
              <p className="text-xs uppercase tracking-widest text-brand-muted group-hover:text-brand-orange mb-6">
                {v.num}
              </p>
              <h3 className="font-display text-4xl md:text-5xl text-brand-ink group-hover:text-brand-white leading-none tracking-tight mb-5">
                {v.title}
                <span className="text-brand-orange">.</span>
              </h3>
              <p className="text-brand-muted group-hover:text-white/70 text-sm md:text-base leading-relaxed transition-colors">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
