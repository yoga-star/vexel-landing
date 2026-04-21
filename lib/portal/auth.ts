import { redirect } from 'next/navigation';
import { createClient, createAdminClient } from '@/lib/portal/supabase/server';

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const admin = process.env.ADMIN_EMAIL?.toLowerCase();
  return !!admin && email.toLowerCase() === admin;
}

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (!isAdminEmail(user.email)) redirect('/no-access');
  return user;
}

/**
 * Get the workspace by slug and confirm the current user has access.
 * Admin bypasses membership check.
 * Uses the service role client so RLS is skipped (we enforce access manually here).
 */
export async function requireWorkspaceAccess(slug: string) {
  const user = await requireUser();
  const admin = createAdminClient();

  const { data: workspace, error } = await admin
    .from('workspaces')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error || !workspace) {
    redirect('/no-access');
  }

  if (isAdminEmail(user.email)) {
    return { user, workspace, isAdmin: true as const };
  }

  const { data: membership } = await admin
    .from('workspace_members')
    .select('id, role')
    .eq('workspace_id', workspace.id)
    .eq('email', user.email!)
    .maybeSingle();

  if (!membership) {
    redirect('/no-access');
  }

  return { user, workspace, isAdmin: false as const, role: membership.role };
}
