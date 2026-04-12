'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';
import SplitText from '@/components/ui/SplitText';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import { estimatorServices, estimatorVolumes } from '@/lib/data';
import { Check } from 'lucide-react';
import clsx from 'clsx';

export default function Estimator() {
  const [selected, setSelected] = useState<string[]>(['Social Media']);
  const [volume, setVolume] = useState('Growth');
  const [submitted, setSubmitted] = useState(false);

  const toggle = (s: string) => {
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  // Simple estimate logic (static — no live price)
  const baseBands = {
    Starter: '\u20b925,000 \u2013 \u20b945,000',
    Growth: '\u20b945,000 \u2013 \u20b975,000',
    Scale: '\u20b975,000 \u2013 \u20b91,20,000',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative bg-brand-ink text-brand-white py-24 md:py-36 overflow-hidden">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-1/3 -left-1/4 w-[70vw] h-[70vw] rounded-full opacity-[0.12] blur-[160px]"
        style={{ background: '#FF5B1F' }}
      />

      <div className="vx-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5">
            <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-5">
              Build your own
            </p>
            <SplitText
              as="h2"
              className="font-display text-display-sm md:text-display text-brand-white leading-[0.95]"
            >
              Mix and match. Get an estimate.
            </SplitText>
            <RevealOnScroll delay={0.2}>
              <p className="mt-6 text-white/60 text-base md:text-lg leading-relaxed max-w-md">
                Tell us what you need and we&rsquo;ll send back a detailed quote within
                24 hours &mdash; usually the same day.
              </p>
            </RevealOnScroll>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-brand-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-10 backdrop-blur-sm"
            >
              {/* Services */}
              <fieldset>
                <legend className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">
                  Services you need
                </legend>
                <div className="flex flex-wrap gap-2">
                  {estimatorServices.map((s) => {
                    const isOn = selected.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggle(s)}
                        aria-pressed={isOn}
                        className={clsx(
                          'px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border',
                          isOn
                            ? 'bg-brand-orange text-brand-white border-brand-orange'
                            : 'bg-transparent text-white/80 border-white/20 hover:border-white/60'
                        )}
                        data-cursor="hover"
                      >
                        {isOn && <Check className="w-3.5 h-3.5 inline mr-1.5" />}
                        {s}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Volume */}
              <fieldset className="mt-8">
                <legend className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">
                  Volume / scope
                </legend>
                <div className="grid grid-cols-3 gap-3">
                  {estimatorVolumes.map((v) => {
                    const isOn = volume === v.label;
                    return (
                      <label
                        key={v.label}
                        className={clsx(
                          'cursor-pointer block p-4 rounded-2xl border text-center transition-all duration-300',
                          isOn
                            ? 'bg-brand-white text-brand-ink border-brand-white'
                            : 'bg-transparent text-white/80 border-white/15 hover:border-white/50'
                        )}
                        data-cursor="hover"
                      >
                        <input
                          type="radio"
                          name="volume"
                          value={v.label}
                          checked={isOn}
                          onChange={() => setVolume(v.label)}
                          className="sr-only"
                        />
                        <span className="block font-display text-xl">{v.label}</span>
                        <span
                          className={clsx(
                            'block text-[11px] mt-1',
                            isOn ? 'text-brand-muted' : 'text-white/50'
                          )}
                        >
                          {v.rough}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Rough estimate */}
              <div className="mt-8 p-5 rounded-2xl border border-brand-orange/30 bg-brand-orange/5">
                <p className="text-xs uppercase tracking-[0.2em] text-brand-orange mb-2">
                  Rough estimate
                </p>
                <p className="font-display text-3xl md:text-4xl text-brand-white">
                  {baseBands[volume as keyof typeof baseBands]}
                  <span className="text-base md:text-lg text-white/50"> /month</span>
                </p>
                <p className="mt-2 text-xs text-white/50">
                  Based on {selected.length || 0} selected service
                  {selected.length === 1 ? '' : 's'} &middot; ad spend &amp; GST billed
                  separately.
                </p>
              </div>

              <div className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-4">
                <MagneticButton
                  onClick={() => handleSubmit(new Event('submit') as any)}
                  variant="primary"
                  size="md"
                >
                  Get my detailed quote →
                </MagneticButton>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm text-white/70"
                  >
                    Hop over to <a href="/contact" className="text-brand-orange underline">contact</a> and tell us more.
                  </motion.p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
