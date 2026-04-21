'use client';

import { useState, FormEvent } from 'react';
import { createClient } from '@/lib/portal/supabase/client';
import { toast } from 'sonner';
import { Loader2, Mail, CheckCircle2 } from 'lucide-react';

export default function LoginForm({
  next,
  alreadySent,
}: {
  next?: string;
  alreadySent?: boolean;
}) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(!!alreadySent);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const supabase = createClient();
      const site = typeof window !== 'undefined' ? window.location.origin : '';
      const redirectTo = `${site}/auth/callback${next ? `?next=${encodeURIComponent(next)}` : ''}`;
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim().toLowerCase(),
        options: { emailRedirectTo: redirectTo },
      });
      if (error) throw error;
      setSent(true);
      toast.success('Check your email', {
        description: 'We just sent you a magic link.',
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Something went wrong';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center text-center py-6">
        <div className="w-14 h-14 rounded-full bg-emerald-400/15 border border-emerald-400/40 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7 text-emerald-300" strokeWidth={1.5} />
        </div>
        <h2 className="text-lg font-semibold mb-2">Magic link sent</h2>
        <p className="text-sm text-neutral-400 max-w-[22rem] leading-relaxed">
          Check <span className="text-neutral-200">{email || 'your email'}</span> — click
          the link to sign in. It expires in 1 hour.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-xs text-neutral-500 hover:text-neutral-300 transition-colors underline underline-offset-4"
        >
          Send to a different email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label mb-2 block" htmlFor="email">Email</label>
        <div className="relative">
          <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            id="email"
            type="email"
            required
            autoFocus
            autoComplete="email"
            className="input pl-10"
            placeholder="you@yourbrand.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !email.trim()}
        className="btn btn-primary w-full"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Sending…
          </>
        ) : (
          <>Send Magic Link →</>
        )}
      </button>
    </form>
  );
}
