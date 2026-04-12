'use client';

import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FilterChips from './FilterChips';
import ProjectCard from './ProjectCard';
import { workProjects, WorkCategory } from '@/lib/data';

export default function WorkGrid() {
  const [active, setActive] = useState<WorkCategory>('All');

  const filtered = useMemo(
    () =>
      active === 'All'
        ? workProjects
        : workProjects.filter((p) => p.categories.includes(active as any)),
    [active]
  );

  return (
    <section className="relative bg-brand-white py-16 md:py-24">
      <div className="vx-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-3">
              Selected projects
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-brand-ink leading-tight">
              Browse the work.
            </h2>
          </div>
          <FilterChips active={active} onChange={setActive} />
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-brand-muted">
            <p className="font-display text-2xl">No projects in this category yet.</p>
            <p className="mt-2 text-sm">Check back soon &mdash; we&rsquo;re always shipping.</p>
          </div>
        )}
      </div>
    </section>
  );
}
