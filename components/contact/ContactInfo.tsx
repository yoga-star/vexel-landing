'use client';

import { Mail, MessageCircle, MapPin, Clock, Instagram, Linkedin } from 'lucide-react';
import RevealOnScroll from '@/components/ui/RevealOnScroll';

export default function ContactInfo() {
  return (
    <aside className="space-y-8">
      <RevealOnScroll>
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-4">
            Direct
          </p>
          <ul className="space-y-4">
            <li>
              <a
                href="mailto:hello@vexelmedia.in"
                className="group flex items-center gap-3 text-brand-ink hover:text-brand-orange transition-colors"
                data-cursor="hover"
              >
                <span className="w-10 h-10 rounded-full border border-brand-gray-line group-hover:border-brand-orange flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-xs text-brand-muted uppercase tracking-widest">
                    Email
                  </span>
                  <span className="font-display text-xl">hello@vexelmedia.in</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-brand-ink hover:text-brand-orange transition-colors"
                data-cursor="hover"
              >
                <span className="w-10 h-10 rounded-full border border-brand-gray-line group-hover:border-brand-orange flex items-center justify-center shrink-0 transition-colors">
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                </span>
                <span>
                  <span className="block text-xs text-brand-muted uppercase tracking-widest">
                    WhatsApp
                  </span>
                  <span className="font-display text-xl">+91 99999 99999</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <div className="pt-8 border-t border-brand-gray-line">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-4">
            Studio
          </p>
          <ul className="space-y-4 text-brand-muted">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-1 text-brand-muted shrink-0" strokeWidth={1.5} />
              <span>
                <span className="block font-display text-lg text-brand-ink">
                  Bengaluru, India
                </span>
                <span className="text-sm">Indiranagar · by appointment</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-1 text-brand-muted shrink-0" strokeWidth={1.5} />
              <span>
                <span className="block font-display text-lg text-brand-ink">
                  Mon &ndash; Fri &middot; 10:00 &ndash; 19:00 IST
                </span>
                <span className="text-sm">Usually replies within a few hours</span>
              </span>
            </li>
          </ul>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.2}>
        <div className="pt-8 border-t border-brand-gray-line">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-4">
            Follow along
          </p>
          <div className="flex flex-wrap gap-3">
            <SocialBadge
              icon={<Instagram className="w-4 h-4" strokeWidth={1.5} />}
              label="Instagram"
              href="https://instagram.com/vexelmedia"
            />
            <SocialBadge
              icon={<Linkedin className="w-4 h-4" strokeWidth={1.5} />}
              label="LinkedIn"
              href="https://linkedin.com/company/vexelmedia"
            />
            <SocialBadge label="Behance" href="https://behance.net" />
            <SocialBadge label="Dribbble" href="https://dribbble.com" />
          </div>
        </div>
      </RevealOnScroll>
    </aside>
  );
}

function SocialBadge({
  icon,
  label,
  href,
}: {
  icon?: React.ReactNode;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-4 py-2.5 border border-brand-gray-line rounded-full text-sm text-brand-ink hover:border-brand-ink hover:bg-brand-ink hover:text-brand-white transition-colors"
      data-cursor="hover"
    >
      {icon}
      {label}
    </a>
  );
}
