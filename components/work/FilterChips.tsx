'use client';

import { workCategories, WorkCategory } from '@/lib/data';
import clsx from 'clsx';

interface Props {
  active: WorkCategory;
  onChange: (c: WorkCategory) => void;
}

export default function FilterChips({ active, onChange }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-2 md:gap-3"
    >
      {workCategories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            className={clsx(
              'relative px-5 md:px-6 py-2.5 md:py-3 rounded-full text-sm font-medium tracking-wide uppercase transition-colors duration-400 ease-out-expo border',
              isActive
                ? 'bg-brand-ink text-brand-white border-brand-ink'
                : 'bg-brand-white text-brand-ink border-brand-gray-line hover:border-brand-ink hover:bg-brand-gray-bg'
            )}
            data-cursor="hover"
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
