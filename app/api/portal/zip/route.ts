import { NextResponse } from 'next/server';
import JSZip from 'jszip';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, assertWorkspaceMember, unauthorized, forbidden } from '@/lib/portal/api';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function GET(req: Request) {
  const { email } = await getAuthContext();
  if (!email) return unauthorized();

  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('workspace');
  const month = searchParams.get('month');
  if (!slug || !month) return NextResponse.json({ error: 'missing params' }, { status: 400 });

  const admin = createAdminClient();
  const { data: workspace } = await admin
    .from('workspaces')
    .select('id, name')
    .eq('slug', slug)
    .maybeSingle();
  if (!workspace) return NextResponse.json({ error: 'workspace not found' }, { status: 404 });

  const canAccess = await assertWorkspaceMember(workspace.id, email);
  if (!canAccess) return forbidden();

  const { data: assets } = await admin
    .from('assets')
    .select('file_name, file_url')
    .eq('workspace_id', workspace.id)
    .eq('month_year', month);

  if (!assets || assets.length === 0) {
    return NextResponse.json({ error: 'no files' }, { status: 404 });
  }

  const zip = new JSZip();
  const seen = new Set<string>();

  await Promise.all(
    assets.map(async (a) => {
      try {
        const r = await fetch(a.file_url);
        if (!r.ok) return;
        const buf = Buffer.from(await r.arrayBuffer());
        let name = a.file_name;
        let i = 1;
        while (seen.has(name)) {
          const dot = a.file_name.lastIndexOf('.');
          name = dot === -1 ? `${a.file_name}-${i}` : `${a.file_name.slice(0, dot)}-${i}${a.file_name.slice(dot)}`;
          i++;
        }
        seen.add(name);
        zip.file(name, buf);
      } catch (e) {
        console.error('[zip] fetch failed for', a.file_url, e);
      }
    })
  );

  const content = await zip.generateAsync({ type: 'nodebuffer' });
  return new Response(new Uint8Array(content), {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${slug}-${month}.zip"`,
    },
  });
}
