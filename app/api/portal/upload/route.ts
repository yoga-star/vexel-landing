import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/portal/supabase/server';
import { getAuthContext, unauthorized, forbidden, badRequest } from '@/lib/portal/api';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(req: Request) {
  const { email, isAdmin } = await getAuthContext();
  if (!email) return unauthorized();
  if (!isAdmin) return forbidden();

  const form = await req.formData();
  const file = form.get('file') as File | null;
  const path = (form.get('path') as string | null) || 'uploads';

  if (!file) return badRequest('No file');

  const admin = createAdminClient();
  const key = `${path}/${Date.now()}-${sanitizeName(file.name)}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await admin.storage
    .from('assets')
    .upload(key, buffer, {
      contentType: file.type || 'application/octet-stream',
      upsert: false,
    });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { data: publicUrlData } = admin.storage.from('assets').getPublicUrl(key);
  // For a private bucket you'd return a signed URL instead — we store the path too
  const signed = await admin.storage.from('assets').createSignedUrl(key, 60 * 60 * 24 * 365 * 5); // 5 years

  return NextResponse.json({
    key,
    url: signed.data?.signedUrl || publicUrlData.publicUrl,
  });
}

function sanitizeName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(0, 120);
}
