'use client';

import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { services } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import SplitText from '@/components/ui/SplitText';

export default function ServicesPreview() {
  return (
    <section className="relative bg-brand-white py-24 md:py-36 overflow-hidden">
      {/* Background wordmark */}
      <div
        aria-hidden="true"
        className="absolute -top-10 left-0 right-0 pointer-events-none select-none text-center"
        style={{
          fontFamily: 'var(--font-clash)',
          fontWeight: 700,
          fontSize: 'clamp(8rem, 25vw, 22rem)',
          lineHeight: 0.85,
          letterSpacing: '-0.06em',
          color: '#f6f6f6',
          whiteSpace: 'nowrap',
        }}
      >
        SERVICES
      </div>

      <div className="vx-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-6">
              What we do
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
            >
              Six disciplines. One obsession: craft that converts.
            </SplitText>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-brand-ink hover:text-brand-orange transition-colors shrink-0"
            data-cursor="hover"
          >
            <span className="text-sm uppercase tracking-widest">All services</span>
            <ArrowUpRight className="w-5 h-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-gray-line border border-brand-gray-line">
          {services.map((s, i) => (
            <ServiceCard key={s.num} index={i} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: { num: string; title: string; desc: string };
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const isLeft = index % 2 === 0;

  return (
    <motion.a
      ref={ref}
      href="/services"
      initial={{ opacity: 0, x: isLeft ? -60 : 60, y: 20 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        duration: 1,
        delay: 0.1 + index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="service-card bg-brand-white p-8 md:p-12 flex flex-col gap-6 min-h-[380px] md:min-h-[440px] group"
      data-cursor="hover"
    >
      <div className="flex items-start justify-between">
        <span className="service-number font-display text-sm md:text-base text-brand-muted tracking-wider">
          {service.num}
        </span>
        <ArrowUpRight
          className="w-6 h-6 text-brand-muted transition-all duration-500 ease-out-expo group-hover:text-brand-white group-hover:rotate-45"
          strokeWidth={1.5}
        />
      </div>

      <div className="mt-auto">
        <h3 className="service-title font-display text-4xl md:text-5xl lg:text-6xl text-brand-ink leading-none tracking-tight mb-5">
          {service.title}
        </h3>
        <p className="service-desc text-brand-muted text-base md:text-lg leading-relaxed max-w-md">
          {service.desc}
        </p>
        <span className="service-link inline-flex items-center gap-2 mt-6 text-sm uppercase tracking-widest text-brand-ink/80">
          Learn more
          <span className="w-8 h-px bg-current" />
        </span>
      </div>
    </motion.a>
  );
}
