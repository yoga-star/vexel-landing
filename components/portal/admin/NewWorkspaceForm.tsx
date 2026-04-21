'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { slugify } from '@/lib/portal/utils';

export default function NewWorkspaceForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugEdited, setSlugEdited] = useState(false);
  const [primaryColor, setPrimaryColor] = useState('#FF5B1F');
  const [instagram, setInstagram] = useState('');
  const [facebook, setFacebook] = useState('');
  const [website, setWebsite] = useState('');
  const [members, setMembers] = useState('');
  const [loading, setLoading] = useState(false);

  function onNameChange(v: string) {
    setName(v);
    if (!slugEdited) setSlug(slugify(v));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) {
      toast.error('Name and slug are required');
      return;
    }
    setLoading(true);
    try {
      const emailList = members
        .split(/[\s,]+/)
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.includes('@'));
      const res = await fetch('/api/portal/workspaces', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          slug: slug.trim(),
          primary_color: primaryColor,
          instagram_handle: instagram.trim() || null,
          facebook_handle: facebook.trim() || null,
          website_url: website.trim() || null,
          members: emailList,
        }),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || 'Failed');
      }
      const { workspace } = await res.json();
      toast.success('Workspace created');
      router.push(`/admin/workspaces/${workspace.slug}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="glass p-6 md:p-8 space-y-5">
      <div>
        <label className="label mb-2 block">Client name</label>
        <input
          className="input"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Medabroad"
          required
        />
      </div>
      <div>
        <label className="label mb-2 block">URL slug</label>
        <div className="flex items-center gap-2">
          <span className="text-sm text-neutral-500 mono">/portal/</span>
          <input
            className="input"
            value={slug}
            onChange={(e) => {
              setSlug(slugify(e.target.value));
              setSlugEdited(true);
            }}
            placeholder="medabroad"
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label mb-2 block">Accent color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="w-11 h-11 rounded-lg border border-white/10 cursor-pointer bg-transparent"
            />
            <input
              className="input font-mono flex-1"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="label mb-2 block">Website</label>
          <input
            className="input"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://…"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label mb-2 block">Instagram handle</label>
          <input
            className="input"
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            placeholder="@medabroad.in"
          />
        </div>
        <div>
          <label className="label mb-2 block">Facebook handle</label>
          <input
            className="input"
            value={facebook}
            onChange={(e) => setFacebook(e.target.value)}
            placeholder="medabroadofficial"
          />
        </div>
      </div>
      <div>
        <label className="label mb-2 block">Member emails (comma or newline separated)</label>
        <textarea
          className="input"
          rows={3}
          value={members}
          onChange={(e) => setMembers(e.target.value)}
          placeholder="client@medabroad.in, marketing@medabroad.in"
        />
        <p className="text-[11px] text-neutral-500 mt-1.5">
          Each email on this list can sign in via magic link and access this workspace only.
        </p>
      </div>
      <div className="flex justify-end gap-2 border-t border-white/5 pt-4">
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Create workspace
        </button>
      </div>
    </form>
  );
}
