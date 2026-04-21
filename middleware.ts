import { type NextRequest, NextResponse } from 'next/server';
import { updatePortalSession } from '@/lib/portal/supabase/middleware';

/**
 * Middleware gates ONLY the portal + admin routes and the login page.
 * Marketing pages (/, /work, /services, /about, /contact) are untouched
 * and stay fully public and statically renderable.
 */

const PORTAL_PREFIXES = [
  '/login',
  '/auth/',
  '/portal',
  '/admin',
  '/api/portal',
  '/no-access',
  '/picker',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only run portal auth logic on portal-related paths
  const isPortalRoute = PORTAL_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + (p === '/login' || p === '/no-access' || p === '/picker' ? '' : ''))
  ) || pathname.startsWith('/portal') || pathname.startsWith('/admin') || pathname.startsWith('/api/portal') || pathname === '/login' || pathname.startsWith('/auth/') || pathname === '/no-access' || pathname === '/picker';

  if (!isPortalRoute) {
    return NextResponse.next();
  }

  return await updatePortalSession(request);
}

export const config = {
  matcher: [
    '/login',
    '/auth/:path*',
    '/portal/:path*',
    '/admin/:path*',
    '/api/portal/:path*',
    '/no-access',
    '/picker',
  ],
};
