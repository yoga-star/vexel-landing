import Link from 'next/link';
import { ShieldOff } from 'lucide-react';
import SignOutButton from '@/components/portal/SignOutButton';

export default function NoAccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 fade-in">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-neutral-500/10 border border-neutral-500/30 flex items-center justify-center mb-6">
          <ShieldOff className="w-7 h-7 text-neutral-400" strokeWidth={1.5} />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mb-3">No access yet</h1>
        <p className="text-neutral-400 leading-relaxed">
          Your email isn&apos;t linked to any workspace on the Vexel Media portal.
          If you&apos;re expecting access, email us and we&apos;ll set you up.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <a href="mailto:hello@vexelmedia.in" className="btn btn-primary">
            Email us
          </a>
          <SignOutButton />
          <Link href="/" className="btn btn-ghost">
            Back to site
          </Link>
        </div>
      </div>
    </main>
  );
}
