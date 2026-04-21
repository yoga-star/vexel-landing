import { NextResponse } from 'next/server';
import { createClient, createAdminClient } from '@/lib/portal/supabase/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const next = url.searchParams.get('next') || '';

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=missing_code', url.origin));
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user) {
    return NextResponse.redirect(new URL('/login?error=invalid_code', url.origin));
  }

  const email = data.user.email?.toLowerCase() || '';
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();

  // If a safe 'next' was provided, use it
  if (next && (next.startsWith('/portal/') || next.startsWith('/admin') || next.startsWith('/picker'))) {
    return NextResponse.redirect(new URL(next, url.origin));
  }

  if (email === adminEmail) {
    return NextResponse.redirect(new URL('/admin', url.origin));
  }

  // Find workspaces for this member
  const admin = createAdminClient();
  const { data: memberships } = await admin
    .from('workspace_members')
    .select('workspace_id, workspaces(slug)')
    .eq('email', email);

  if (!memberships || memberships.length === 0) {
    return NextResponse.redirect(new URL('/no-access', url.origin));
  }

  if (memberships.length === 1) {
    const row = memberships[0] as { workspaces?: { slug?: string } | null };
    const slug = row.workspaces?.slug;
    if (slug) return NextResponse.redirect(new URL(`/portal/${slug}`, url.origin));
  }

  return NextResponse.redirect(new URL('/picker', url.origin));
}
