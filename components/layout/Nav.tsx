'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { LogIn } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { navLinks } from '@/lib/data';
import clsx from 'clsx';

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-out-expo',
          scrolled
            ? 'bg-brand-white/85 backdrop-blur-md border-b border-brand-gray-line'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="vx-container flex items-center justify-between h-[72px] md:h-[84px]">
          {/* Wordmark */}
          <Link
            href="/"
            className="text-brand-ink font-display text-xl md:text-2xl leading-none tracking-tight"
            data-cursor="hover"
            aria-label="Vexel Media home"
          >
            Vexel<span className="text-brand-orange">.</span>
            <span className="sr-only">Media</span>
          </Link>

          {/* Center nav — desktop */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    'relative text-sm font-medium tracking-wide uppercase transition-colors duration-300',
                    active ? 'text-brand-orange' : 'text-brand-ink hover:text-brand-orange'
                  )}
                  data-cursor="hover"
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-brand-orange" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA — Client Login */}
          <div className="hidden md:block">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-ink text-brand-white text-sm font-medium tracking-wide hover:bg-brand-orange transition-colors duration-500 ease-out-expo"
              data-cursor="hover"
            >
              <LogIn className="w-4 h-4" strokeWidth={1.75} />
              Client Login
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 z-[101]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span
              className={clsx(
                'block w-6 h-[2px] bg-brand-ink transition-all duration-400 ease-out-expo',
                mobileOpen && 'rotate-45 translate-y-[7px]'
              )}
            />
            <span
              className={clsx(
                'block w-6 h-[2px] bg-brand-ink transition-all duration-400 ease-out-expo',
                mobileOpen && 'opacity-0'
              )}
            />
            <span
              className={clsx(
                'block w-6 h-[2px] bg-brand-ink transition-all duration-400 ease-out-expo',
                mobileOpen && '-rotate-45 -translate-y-[7px]'
              )}
            />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
