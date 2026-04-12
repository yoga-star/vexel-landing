'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ParallaxImage from '@/components/ui/ParallaxImage';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SplitText from '@/components/ui/SplitText';
import { featuredWork } from '@/lib/data';
import { images } from '@/lib/images';

const imageMap: Record<string, string> = {
  medabroad: images.medabroad,
  'vidhya-shekhar': images.vidhyaShekhar,
};

export default function FeaturedWork() {
  return (
    <section className="relative bg-brand-gray-bg py-24 md:py-36 overflow-hidden">
      <div className="vx-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-20">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-6">
              Selected work
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95] max-w-3xl"
            >
              Work that moves numbers.
            </SplitText>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-brand-ink hover:text-brand-orange transition-colors shrink-0"
            data-cursor="hover"
          >
            <span className="text-sm uppercase tracking-widest">View all</span>
            <ArrowUpRight className="w-5 h-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:gap-14">
          {featuredWork.map((project, i) => (
            <RevealOnScroll key={project.slug} delay={i * 0.1}>
              <Link
                href="/work"
                className="group block relative"
                data-cursor="hover"
              >
                <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-brand-ink">
                  <ParallaxImage
                    src={imageMap[project.slug]}
                    alt={`${project.title} — ${project.tagline}`}
                    strength={12}
                    sizes="(max-width: 768px) 100vw, 90vw"
                    containerClassName="absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-brand-black/20 to-transparent" />

                  {/* Content overlay */}
                  <div className="absolute inset-0 p-6 md:p-12 lg:p-16 flex flex-col justify-end">
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs uppercase tracking-widest text-brand-white/80 px-3 py-1.5 border border-brand-white/30 rounded-full backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="text-xs uppercase tracking-widest text-brand-white/50 ml-auto hidden md:inline">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display text-5xl md:text-7xl lg:text-8xl text-brand-white leading-[0.9] tracking-tight mb-3">
                      {project.title}
                      <span className="text-brand-orange">.</span>
                    </h3>
                    <p className="text-brand-white/80 text-lg md:text-xl max-w-2xl mb-3">
                      {project.tagline}
                    </p>
                    <div className="flex items-center gap-4 mt-4">
                      <span className="text-brand-orange font-display text-xl md:text-2xl">
                        {project.metric}
                      </span>
                      <span className="hidden md:inline text-brand-white/30">/</span>
                      <span className="hidden md:inline-flex items-center gap-1.5 text-brand-white/80 text-sm uppercase tracking-widest group-hover:text-brand-orange transition-colors">
                        View project
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45"
                          strokeWidth={1.5}
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
