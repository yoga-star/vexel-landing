'use client';

import Link from 'next/link';
import { Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { navLinks, services } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white relative overflow-hidden">
      {/* Massive background wordmark */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none"
        style={{
          fontFamily: 'var(--font-clash)',
          fontWeight: 700,
          fontSize: 'clamp(10rem, 28vw, 30rem)',
          lineHeight: 0.75,
          letterSpacing: '-0.06em',
          color: 'rgba(255, 255, 255, 0.04)',
          whiteSpace: 'nowrap',
        }}
      >
        VEXEL.
      </div>

      <div className="vx-container relative z-10 pt-24 pb-10">
        {/* Top — huge pitch */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-20 border-b border-white/10">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6">
              Let's collaborate
            </p>
            <h2 className="font-display text-display-sm md:text-display leading-[0.95]">
              Have an idea?
              <br />
              <span className="italic text-brand-orange">Let's make it real.</span>
            </h2>
          </div>
          <div className="md:col-span-5 flex md:justify-end md:items-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 text-brand-white hover:text-brand-orange transition-colors"
              data-cursor="hover"
            >
              <span className="font-display text-2xl md:text-3xl">Start a project</span>
              <ArrowUpRight
                className="w-7 h-7 md:w-9 md:h-9 transition-transform duration-500 ease-out-expo group-hover:rotate-45"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>

        {/* Middle — columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 py-16">
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              className="inline-block text-brand-white font-display text-3xl tracking-tight mb-4"
              data-cursor="hover"
            >
              Vexel<span className="text-brand-orange">.</span>
            </Link>
            <p className="text-white/60 text-sm max-w-xs leading-relaxed">
              Design-first growth for modern brands. Crafted in Bengaluru.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/vexelmedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
                data-cursor="hover"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/vexelmedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
                data-cursor="hover"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/vexelmedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:border-brand-orange hover:text-brand-orange transition-colors"
                data-cursor="hover"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3 md:col-start-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-5">Navigate</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/80 hover:text-brand-orange transition-colors"
                    data-cursor="hover"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-5">Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.title} className="text-white/80">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-5">Contact</p>
            <ul className="space-y-3 text-white/80">
              <li>
                <a
                  href="mailto:hello@vexelmedia.in"
                  className="hover:text-brand-orange transition-colors"
                  data-cursor="hover"
                >
                  hello@vexelmedia.in
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919999999999"
                  className="hover:text-brand-orange transition-colors"
                  data-cursor="hover"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-white/60 text-sm">Bengaluru, India</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-white/40 pt-6 border-t border-white/10">
          <p>© {new Date().getFullYear()} Vexel Media · All rights reserved.</p>
          <p>Crafted with care in Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}
