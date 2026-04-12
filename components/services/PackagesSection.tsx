'use client';

import PricingTierCard from './PricingTier';
import SplitText from '@/components/ui/SplitText';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import { PricingTier } from '@/lib/data';

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  tiers: PricingTier[];
  bg?: 'white' | 'gray';
}

export default function PackagesSection({
  eyebrow,
  title,
  description,
  tiers,
  bg = 'white',
}: Props) {
  return (
    <section className={bg === 'gray' ? 'bg-brand-gray-bg' : 'bg-brand-white'}>
      <div className="vx-container py-24 md:py-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              {eyebrow}
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-ink leading-[0.95]"
            >
              {title}
            </SplitText>
          </div>
          <div className="md:col-span-5 md:pt-4">
            <RevealOnScroll delay={0.2}>
              <p className="text-brand-muted text-base md:text-lg leading-relaxed">
                {description}
              </p>
            </RevealOnScroll>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
          {tiers.map((tier, i) => (
            <PricingTierCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>

        <RevealOnScroll delay={0.3}>
          <p className="mt-14 text-xs md:text-sm text-brand-muted text-center max-w-2xl mx-auto">
            * All prices in INR. Ad spend is billed separately directly to your own accounts.
            GST extra. Minimum 3-month commitment for retainers.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
