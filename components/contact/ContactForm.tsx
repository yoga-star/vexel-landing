'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import MagneticButton from '@/components/ui/MagneticButton';

type Status = 'idle' | 'loading' | 'success' | 'error';

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);

    // If Formspree isn't configured yet, still surface a success state
    // so the form is usable during development.
    if (!FORMSPREE_ID || FORMSPREE_ID === 'your_form_id_here') {
      setTimeout(() => setStatus('success'), 600);
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        const j = await res.json().catch(() => ({}));
        setErrorMsg(j?.errors?.[0]?.message || 'Something went wrong. Try again.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error. Please email hello@vexelmedia.in instead.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative p-10 md:p-14 bg-brand-white border border-brand-gray-line rounded-3xl text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center mb-6">
          <Check className="w-7 h-7 text-brand-orange" strokeWidth={2.5} />
        </div>
        <h3 className="font-display text-3xl md:text-4xl text-brand-ink mb-3">
          Thanks. We&rsquo;ll be in touch.
        </h3>
        <p className="text-brand-muted max-w-sm mx-auto text-sm md:text-base">
          We&rsquo;ll reply within one working day. If it&rsquo;s urgent, email{' '}
          <a
            href="mailto:hello@vexelmedia.in"
            className="text-brand-orange underline"
          >
            hello@vexelmedia.in
          </a>
          .
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative p-6 md:p-10 bg-brand-white border border-brand-gray-line rounded-3xl"
      aria-label="Contact Vexel Media"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        <Field label="Name" name="name" required placeholder="Your full name" />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          placeholder="you@brand.com"
        />
        <Field label="Company" name="company" placeholder="Brand / company name" />
        <Select
          label="Service interest"
          name="service"
          options={[
            'Branding',
            'Social Media',
            'Meta Ads',
            'Google Ads',
            'SEO',
            'Web Design',
            'UGC Video',
            'Full-stack retainer',
            'Not sure yet',
          ]}
        />
        <Select
          label="Monthly budget"
          name="budget"
          options={[
            '\u20b925K \u2013 50K',
            '\u20b950K \u2013 1L',
            '\u20b91L \u2013 2L',
            '\u20b92L+',
            'Not sure yet',
          ]}
        />
        <Select
          label="Timeline"
          name="timeline"
          options={['ASAP', '2\u20134 weeks', '1\u20132 months', '3+ months', 'Just exploring']}
        />
      </div>

      <div className="mt-5 md:mt-6">
        <Textarea
          label="Project details"
          name="message"
          required
          placeholder="Tell us about your brand, the problem you want to solve, and what success looks like."
        />
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute opacity-0 pointer-events-none"
      />

      <div className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-4">
        <MagneticButton variant="primary" size="md" onClick={() => {}}>
          {status === 'loading' ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending&hellip;
            </span>
          ) : (
            'Send message →'
          )}
        </MagneticButton>
        {/* Keep a real submit button for accessibility + form validation */}
        <button type="submit" className="sr-only">
          Send
        </button>
        <p className="text-xs text-brand-muted">
          By sending, you agree to our{' '}
          <a href="#" className="underline hover:text-brand-orange">
            privacy policy
          </a>
          .
        </p>
      </div>

      {status === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="mt-6 flex items-start gap-2 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </motion.div>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-brand-muted mb-2">
        {label} {required && <span className="text-brand-orange">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-brand-gray-line focus:border-brand-ink focus:outline-none py-3 text-brand-ink placeholder:text-brand-muted/60 transition-colors"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-brand-muted mb-2">
        {label}
      </span>
      <select
        name={name}
        className="w-full bg-transparent border-b border-brand-gray-line focus:border-brand-ink focus:outline-none py-3 text-brand-ink cursor-pointer"
        defaultValue=""
      >
        <option value="" disabled>
          Select one&hellip;
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Textarea({
  label,
  name,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-brand-muted mb-2">
        {label} {required && <span className="text-brand-orange">*</span>}
      </span>
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        rows={5}
        className="w-full bg-transparent border-b border-brand-gray-line focus:border-brand-ink focus:outline-none py-3 text-brand-ink placeholder:text-brand-muted/60 resize-none transition-colors"
      />
    </label>
  );
}
