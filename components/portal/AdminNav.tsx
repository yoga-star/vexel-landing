'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Workspace } from '@/lib/portal/types';

export default function AdminNav({
  email,
  workspaces,
  currentSlug,
}: {
  email: string;
  workspaces: Pick<Workspace, 'slug' | 'name' | 'primary_color'>[];
  currentSlug?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = workspaces.find((w) => w.slug === currentSlug);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0a]/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <div className="flex items-center gap-4 md:gap-6 min-w-0">
            <Link
              href="/"
              className="text-base font-bold tracking-tight text-neutral-300 hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-bricolage)' }}
              title="Back to vexelmedia.in"
            >
              Vexel<span style={{ color: '#FF5B1F' }}>.</span>
            </Link>
            <span className="pill border-amber-400/50 bg-amber-400/10 text-amber-200">
              <Shield className="w-3 h-3" /> Admin
            </span>

            {current && (
              <>
                <span className="hidden sm:block h-5 w-px bg-white/10" />
                <div className="hidden sm:flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-md text-[10px] font-semibold flex items-center justify-center"
                    style={{
                      background: current.primary_color + '25',
                      border: `1px solid ${current.primary_color}60`,
                    }}
                  >
                    {current.name.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium truncate max-w-[160px]">
                    {current.name}
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className={`hidden sm:inline-flex btn ${pathname === '/admin' ? 'btn-ghost' : 'btn-ghost'}`}
            >
              All workspaces
            </Link>
            <details className="relative hidden sm:block">
              <summary className="list-none cursor-pointer select-none">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors text-sm">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold bg-white/10">
                    {email.slice(0, 1).toUpperCase()}
                  </div>
                  <span className="text-neutral-300 max-w-[140px] truncate">{email}</span>
                </div>
              </summary>
              <div className="absolute right-0 top-full mt-2 w-52 glass elev p-2 text-sm z-[60]">
                <form action="/auth/signout" method="post">
                  <button type="submit" className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-neutral-300">
                    Sign out
                  </button>
                </form>
              </div>
            </details>

            <button
              onClick={() => setOpen(!open)}
              className="sm:hidden w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/5"
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="sm:hidden pb-4 border-t border-white/5 pt-3 text-sm">
            <Link href="/admin" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-white/5">
              All workspaces
            </Link>
            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
              <span className="text-neutral-500 text-xs truncate">{email}</span>
              <form action="/auth/signout" method="post">
                <button className="text-xs text-neutral-400 hover:text-white underline underline-offset-4">
                  Sign out
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
