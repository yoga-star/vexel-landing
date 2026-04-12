'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';
import { PricingTier as Tier } from '@/lib/data';
import clsx from 'clsx';

interface Props {
  tier: Tier;
  index: number;
}

export default function PricingTierCard({ tier, index }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={clsx(
        'relative flex flex-col p-8 md:p-10 rounded-3xl border transition-all duration-500 ease-out-expo',
        tier.popular
          ? 'bg-brand-ink text-brand-white border-brand-ink md:-translate-y-4 shadow-2xl'
          : 'bg-brand-white text-brand-ink border-brand-gray-line hover:border-brand-ink'
      )}
    >
      {tier.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1.5 bg-brand-orange text-brand-white text-xs uppercase tracking-widest rounded-full shadow">
          <Sparkles className="w-3 h-3" /> Most popular
        </span>
      )}

      <header className="pb-6 border-b border-current/10">
        <p
          className={clsx(
            'text-xs uppercase tracking-[0.2em] mb-4',
            tier.popular ? 'text-brand-orange' : 'text-brand-muted'
          )}
        >
          {tier.audience || tier.name}
        </p>
        <h3 className="font-display text-3xl md:text-4xl leading-none mb-6">
          {tier.name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="font-display text-5xl md:text-6xl leading-none tracking-tight">
            {tier.price}
          </span>
          <span
            className={clsx(
              'text-sm',
              tier.popular ? 'text-brand-white/60' : 'text-brand-muted'
            )}
          >
            {tier.interval}
          </span>
        </div>
        <p
          className={clsx(
            'mt-5 text-sm md:text-base leading-relaxed',
            tier.popular ? 'text-brand-white/80' : 'text-brand-muted'
          )}
        >
          {tier.summary}
        </p>
      </header>

      <ul className="py-8 space-y-3 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm md:text-base">
            <Check
              className={clsx(
                'w-5 h-5 shrink-0 mt-0.5',
                tier.popular ? 'text-brand-orange' : 'text-brand-orange'
              )}
              strokeWidth={2.5}
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <MagneticButton
        href="/contact"
        variant={tier.popular ? 'white' : 'primary'}
        size="md"
        className="w-full justify-center"
      >
        Choose {tier.name} →
      </MagneticButton>
    </motion.article>
  );
}
