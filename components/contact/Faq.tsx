'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import SplitText from '@/components/ui/SplitText';
import { faqs } from '@/lib/data';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-brand-gray-bg py-24 md:py-36">
      <div className="vx-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              Questions
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
            >
              Before you ask.
            </SplitText>
            <p className="mt-8 text-brand-muted text-base md:text-lg max-w-md">
              Didn&rsquo;t find your answer? Email{' '}
              <a
                href="mailto:hello@vexelmedia.in"
                className="text-brand-orange underline"
              >
                hello@vexelmedia.in
              </a>{' '}
              &mdash; we reply fast.
            </p>
          </div>

          <div className="md:col-span-7">
            <ul className="border-t border-brand-ink/10">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q} className="border-b border-brand-ink/10">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="w-full flex items-center justify-between gap-6 py-6 md:py-8 text-left group"
                      data-cursor="hover"
                    >
                      <span className="font-display text-xl md:text-2xl lg:text-3xl text-brand-ink leading-tight group-hover:text-brand-orange transition-colors">
                        {f.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="shrink-0 w-10 h-10 rounded-full border border-brand-ink/20 flex items-center justify-center text-brand-ink group-hover:border-brand-orange group-hover:text-brand-orange transition-colors"
                      >
                        <Plus className="w-4 h-4" strokeWidth={2} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-8 pr-14 text-brand-muted text-base md:text-lg leading-relaxed max-w-2xl">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
