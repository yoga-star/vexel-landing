'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Counter from '@/components/ui/Counter';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SplitText from '@/components/ui/SplitText';
import { images } from '@/lib/images';

export default function MedabroadDeepDive() {
  return (
    <section className="relative bg-brand-gray-bg py-24 md:py-36 overflow-hidden">
      <div className="vx-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              Case study &middot; Medabroad
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
            >
              From invisible brand to industry leader in 60 days.
            </SplitText>
          </div>
          <div className="md:col-span-5 md:pt-4">
            <RevealOnScroll delay={0.2}>
              <p className="text-brand-muted text-base md:text-lg leading-relaxed">
                Medabroad is one of India&rsquo;s fastest-growing MBBS-abroad consultancies.
                We rebuilt their brand, site and paid funnels from scratch &mdash; and
                3&times;&rsquo;d their lead volume in two months.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        {/* Before / After */}
        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
            <div className="relative group">
              <span className="absolute top-5 left-5 z-10 px-4 py-2 bg-brand-white/90 backdrop-blur-sm text-xs uppercase tracking-widest text-brand-ink rounded-full">
                Before
              </span>
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-ink">
                <Image
                  src={images.beforeMockup}
                  alt="Medabroad website before the rebuild — outdated layout and weak hierarchy"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                />
              </div>
            </div>
            <div className="relative group md:mt-16">
              <span className="absolute top-5 left-5 z-10 px-4 py-2 bg-brand-orange text-xs uppercase tracking-widest text-brand-white rounded-full">
                After
              </span>
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-ink">
                <Image
                  src={images.afterMockup}
                  alt="Medabroad website after the Vexel rebuild — cinematic, conversion-first design"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out-expo"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-gray-line border border-brand-gray-line mb-16">
          {[
            { value: 3, suffix: '×', label: 'Increase in monthly lead volume' },
            { value: 62, suffix: '%', label: 'Drop in cost per qualified lead' },
            { value: 8, suffix: 'k+', label: 'Organic site visits in month one' },
          ].map((m, i) => (
            <RevealOnScroll
              key={m.label}
              delay={0.1 + i * 0.1}
              className="bg-brand-white p-8 md:p-12"
            >
              <div className="font-display text-5xl md:text-6xl lg:text-7xl text-brand-ink leading-none tracking-tight">
                <Counter value={m.value} suffix={m.suffix} />
              </div>
              <p className="mt-4 text-brand-muted text-sm md:text-base max-w-xs">
                {m.label}
              </p>
            </RevealOnScroll>
          ))}
        </div>

        {/* Testimonial */}
        <RevealOnScroll delay={0.2}>
          <blockquote className="relative max-w-4xl mx-auto text-center py-10">
            <span
              aria-hidden="true"
              className="block font-display text-7xl md:text-9xl text-brand-orange leading-none mb-2"
            >
              &ldquo;
            </span>
            <p className="font-display text-2xl md:text-4xl lg:text-5xl text-brand-ink leading-tight">
              Vexel felt like an in-house team from day one. They understood our category
              better than agencies we&rsquo;d paid 3&times; more.
            </p>
            <footer className="mt-8 text-sm uppercase tracking-[0.25em] text-brand-muted">
              &mdash; Founder, Medabroad
            </footer>
          </blockquote>
        </RevealOnScroll>
      </div>
    </section>
  );
}
