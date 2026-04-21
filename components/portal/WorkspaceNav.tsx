'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, MessagesSquare, FolderOpen, Instagram, Facebook, Globe2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import SignOutButton from './SignOutButton';
import type { Workspace } from '@/lib/portal/types';
import { cn } from '@/lib/portal/utils';

export default function WorkspaceNav({
  workspace,
  email,
  isAdmin,
}: {
  workspace: Workspace;
  email: string;
  isAdmin: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const base = `/portal/${workspace.slug}`;
  const links = [
    { href: base, label: 'Dashboard', icon: Home },
    { href: `${base}/calendar`, label: 'Calendar', icon: Calendar },
    { href: `${base}/requests`, label: 'Requests', icon: MessagesSquare },
    { href: `${base}/library`, label: 'Library', icon: FolderOpen },
  ];

  const active = (href: string) => {
    if (href === base) return pathname === href;
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0a]/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          {/* Left: Vexel wordmark + workspace */}
          <div className="flex items-center gap-3 md:gap-5 min-w-0">
            <Link
              href="/"
              className="text-sm md:text-base font-bold tracking-tight text-neutral-300 hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-bricolage)' }}
              title="Back to vexelmedia.in"
            >
              Vexel<span style={{ color: '#FF5B1F' }}>.</span>
            </Link>
            <div className="h-5 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-xs flex-shrink-0"
                style={{
                  background: workspace.primary_color + '25',
                  border: `1px solid ${workspace.primary_color}60`,
                  color: '#fff',
                }}
              >
                {workspace.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 hidden sm:block">
                <p className="font-semibold text-sm leading-tight truncate">{workspace.name}</p>
                {isAdmin && (
                  <p className="text-[10px] uppercase tracking-[0.15em] text-amber-300 font-mono leading-tight mt-0.5">
                    Admin view
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Center: nav links (desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'px-3.5 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors',
                  active(l.href)
                    ? 'bg-white/8 text-white'
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                )}
                style={active(l.href) ? { boxShadow: `inset 0 0 0 1px ${workspace.primary_color}40` } : {}}
              >
                <l.icon className="w-4 h-4" strokeWidth={1.75} />
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right: social + email */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1">
              {workspace.instagram_handle && (
                <a
                  href={`https://instagram.com/${workspace.instagram_handle.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:text-white hover:bg-white/5 transition-colors"
                  title={`@${workspace.instagram_handle.replace('@', '')}`}
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
              {workspace.facebook_handle && (
                <a
                  href={`https://facebook.com/${workspace.facebook_handle}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Facebook className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
              {workspace.website_url && (
                <a
                  href={workspace.website_url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Globe2 className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
            </div>
            <div className="hidden md:block w-px h-5 bg-white/10 mx-1" />
            <details className="relative hidden md:block">
              <summary className="list-none cursor-pointer select-none">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors text-sm">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
                    style={{
                      background: workspace.primary_color + '25',
                      color: '#fff',
                    }}
                  >
                    {email.slice(0, 1).toUpperCase()}
                  </div>
                  <span className="text-neutral-300 max-w-[140px] truncate">{email}</span>
                </div>
              </summary>
              <div className="absolute right-0 top-full mt-2 w-56 glass elev p-2 text-sm z-[60]">
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="block px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-neutral-300"
                  >
                    Admin dashboard
                  </Link>
                )}
                <form action="/auth/signout" method="post">
                  <button
                    type="submit"
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-neutral-300"
                  >
                    Sign out
                  </button>
                </form>
              </div>
            </details>

            {/* Mobile: hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/5"
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-4 border-t border-white/5 pt-3 -mx-4 md:-mx-6 px-4 md:px-6">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'px-3 py-2.5 rounded-lg text-sm flex items-center gap-3',
                    active(l.href)
                      ? 'bg-white/8 text-white'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  )}
                >
                  <l.icon className="w-4 h-4" strokeWidth={1.75} />
                  {l.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm text-amber-200 hover:bg-white/5"
                >
                  Admin dashboard
                </Link>
              )}
            </nav>
            <div className="mt-3 pt-3 border-t border-white/5 text-xs flex items-center justify-between">
              <span className="text-neutral-500 truncate">{email}</span>
              <form action="/auth/signout" method="post">
                <button className="text-neutral-400 hover:text-white underline underline-offset-4">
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
