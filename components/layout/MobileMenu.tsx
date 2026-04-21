'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '@/lib/data';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 bg-brand-ink z-[99] lg:hidden flex flex-col"
        >
          <div className="flex-1 flex flex-col justify-center px-6 pt-20 pb-10">
            <nav aria-label="Mobile primary">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.25 + i * 0.08,
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="text-brand-white font-display text-5xl sm:text-6xl leading-none tracking-tight hover:text-brand-orange transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="mt-10 flex"
            >
              <Link
                href="/login"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-orange text-brand-white text-sm font-medium tracking-wide hover:bg-brand-orange-hover transition-colors"
              >
                Client Login →
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="mt-10 pt-8 border-t border-white/10 flex flex-col gap-3"
            >
              <span className="text-xs uppercase tracking-widest text-white/40">
                Get in touch
              </span>
              <a
                href="mailto:hello@vexelmedia.in"
                className="text-brand-white text-lg hover:text-brand-orange transition-colors"
              >
                hello@vexelmedia.in
              </a>
              <p className="text-white/60 text-sm">Bengaluru · India</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
