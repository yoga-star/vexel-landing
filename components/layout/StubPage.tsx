import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Props {
  title: string;
  eyebrow?: string;
}

export default function StubPage({ title, eyebrow = 'Coming soon' }: Props) {
  return (
    <section className="min-h-screen flex items-center justify-center pt-32 pb-24 relative overflow-hidden">
      {/* Background wordmark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{
          fontFamily: 'var(--font-clash)',
          fontWeight: 700,
          fontSize: 'clamp(12rem, 35vw, 36rem)',
          lineHeight: 0.85,
          letterSpacing: '-0.06em',
          color: '#f4f4f4',
          whiteSpace: 'nowrap',
        }}
      >
        VEXEL
      </div>

      <div className="vx-container relative z-10 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-orange mb-6">{eyebrow}</p>
        <h1 className="font-display text-display md:text-hero leading-[0.9] text-brand-ink max-w-5xl mx-auto">
          {title}
        </h1>
        <p className="mt-8 text-brand-muted max-w-xl mx-auto text-lg">
          We're still crafting this page. Meanwhile, explore the rest of our work or get in
          touch — we'd love to hear from you.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-ink text-brand-white rounded-full hover:bg-brand-orange transition-colors duration-500 ease-out-expo"
            data-cursor="hover"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <Link
            href="mailto:hello@vexelmedia.in"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-brand-ink text-brand-ink rounded-full hover:bg-brand-ink hover:text-brand-white transition-colors duration-500 ease-out-expo"
            data-cursor="hover"
          >
            hello@vexelmedia.in
          </Link>
        </div>
      </div>
    </section>
  );
}
