'use client';

import { motion } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';

export default function WorkPlaceholder() {
  return (
    <section className="relative bg-brand-gray-bg py-24 md:py-36 overflow-hidden">
      {/* Background text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.04]"
        style={{
          fontFamily: 'var(--font-clash)',
          fontWeight: 700,
          fontSize: 'clamp(8rem, 22vw, 24rem)',
          lineHeight: 0.85,
          letterSpacing: '-0.06em',
          whiteSpace: 'nowrap',
        }}
      >
        WORK
      </div>

      <div className="vx-container relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm uppercase tracking-[0.25em] text-brand-orange mb-6"
        >
          Selected work
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-display-sm md:text-display leading-[0.9] text-brand-ink max-w-3xl mx-auto"
        >
          Case studies coming soon.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-brand-muted max-w-lg mx-auto text-lg leading-relaxed"
        >
          We're putting the finishing touches on our portfolio. In the meantime, let's talk about what we can build for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10"
        >
          <MagneticButton href="/contact" variant="primary" size="lg">
            Start a project →
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
