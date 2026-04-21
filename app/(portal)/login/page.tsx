import Link from 'next/link';
import LoginForm from '@/components/portal/LoginForm';

export default function LoginPage({
  searchParams,
}: {
  searchParams?: { next?: string; sent?: string };
}) {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 fade-in">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="inline-block mb-10 text-2xl font-bold tracking-tight"
          style={{ fontFamily: 'var(--font-bricolage)' }}
        >
          Vexel<span className="text-portal-accent" style={{ color: '#FF5B1F' }}>.</span>
        </Link>

        <div className="glass elev p-8 md:p-10">
          <p className="label mb-4">Client Portal</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 leading-[1.05]">
            Sign in
          </h1>
          <p className="text-sm text-neutral-400 mb-8 leading-relaxed">
            Enter your email and we&apos;ll send you a one-time magic link — no passwords needed.
          </p>

          <LoginForm next={searchParams?.next} alreadySent={searchParams?.sent === '1'} />
        </div>

        <p className="mt-8 text-xs text-neutral-500 text-center">
          Can&apos;t sign in? Email{' '}
          <a className="underline underline-offset-4" href="mailto:hello@vexelmedia.in">
            hello@vexelmedia.in
          </a>
        </p>
        <p className="mt-2 text-xs text-neutral-600 text-center">
          <Link href="/" className="hover:text-neutral-400 transition-colors">
            ← Back to vexelmedia.in
          </Link>
        </p>
      </div>
    </main>
  );
}
