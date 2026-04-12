'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ParallaxImage from '@/components/ui/ParallaxImage';
import { WorkProject } from '@/lib/data';
import { getProjectImage } from '@/lib/images';
import clsx from 'clsx';

interface Props {
  project: WorkProject;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        'relative group',
        project.wide ? 'md:col-span-12' : 'md:col-span-6',
        !project.wide && isLeft && 'md:mt-16',
        !project.wide && !isLeft && 'md:mb-16'
      )}
    >
      <Link
        href="#"
        className="block relative"
        data-cursor="hover"
        aria-label={`${project.title} case study`}
      >
        <div
          className={clsx(
            'relative overflow-hidden bg-brand-ink',
            project.wide ? 'aspect-[21/9] md:aspect-[24/9]' : 'aspect-[4/5]'
          )}
        >
          <ParallaxImage
            src={getProjectImage(project.imageKey)}
            alt={`${project.title} — ${project.tagline}`}
            strength={14}
            sizes={project.wide ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
            containerClassName="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-brand-black/10 to-transparent" />

          <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
            {project.categories.map((c) => (
              <span
                key={c}
                className="text-[10px] md:text-xs uppercase tracking-widest text-brand-white/90 px-3 py-1.5 border border-brand-white/30 rounded-full backdrop-blur-sm"
              >
                {c}
              </span>
            ))}
          </div>
          <span className="absolute top-5 right-5 text-[10px] md:text-xs uppercase tracking-widest text-brand-white/60">
            {project.year}
          </span>

          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 lg:p-10 flex items-end justify-between gap-4">
            <div>
              <h3
                className={clsx(
                  'font-display text-brand-white leading-[0.9] tracking-tight mb-1',
                  project.wide ? 'text-5xl md:text-7xl lg:text-8xl' : 'text-3xl md:text-4xl lg:text-5xl'
                )}
              >
                {project.title}
                <span className="text-brand-orange">.</span>
              </h3>
              <p
                className={clsx(
                  'text-brand-white/80',
                  project.wide ? 'text-base md:text-xl max-w-2xl' : 'text-sm md:text-base max-w-xs'
                )}
              >
                {project.tagline}
              </p>
              <p className="mt-2 text-brand-orange font-display text-base md:text-xl">
                {project.metric}
              </p>
            </div>
            <ArrowUpRight
              className="hidden md:block w-10 h-10 text-brand-white/80 shrink-0 transition-all duration-500 ease-out-expo group-hover:text-brand-orange group-hover:rotate-45"
              strokeWidth={1.5}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
