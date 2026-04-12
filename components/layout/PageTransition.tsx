'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [firstLoad, setFirstLoad] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setFirstLoad(false), 1200);
    return () => clearTimeout(t);
  }, []);

  // Reset scroll to top on every route change (beats Chrome's scroll restoration).
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {/* Page-load black curtain (only on first mount) */}
      <AnimatePresence>
        {firstLoad && (
          <motion.div
            key="page-load-curtain"
            initial={{ y: 0 }}
            animate={{ y: '-100%' }}
            exit={{ y: '-100%' }}
            transition={{
              duration: 1.1,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.1,
            }}
            className="fixed inset-0 bg-brand-black z-[9000] pointer-events-none"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.1, times: [0, 0.2, 0.7, 1] }}
                className="text-brand-white font-display text-4xl md:text-6xl tracking-tight"
              >
                Vexel<span className="text-brand-orange">.</span>
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Route transition curtain */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
