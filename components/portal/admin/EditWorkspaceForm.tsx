'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Workspace } from '@/lib/portal/types';

export default function EditWorkspaceForm({ workspace }: { workspace: Workspace }) {
  const router = useRouter();
  const [name, setName] = useState(workspace.name);
  const [primaryColor, setPrimaryColor] = useState(workspace.primary_color || '#FF5B1F');
  const [instagram, setInstagram] = useState(workspace.instagram_handle || '');
  const [facebook, setFacebook] = useState(workspace.facebook_handle || '');
  const [website, setWebsite] = useState(workspace.website_url || '');
  const [logo, setLogo] = useState(workspace.logo_url || '');
  const [loading, setLoading] = useState(false);

  async function save(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/portal/workspaces/${workspace.slug}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          primary_color: primaryColor,
          instagram_handle: instagram.trim() || null,
          facebook_handle: facebook.trim() || null,
          website_url: website.trim() || null,
          logo_url: logo.trim() || null,
        }),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success('Saved');
      router.refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
    } finally {
      setLoading(false);
    }
  }

  async function deleteWorkspace() {
    if (!confirm(`Delete "${workspace.name}"? This removes all its posts, requests, and assets. This cannot be undone.`)) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/portal/workspaces/${workspace.slug}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed');
      toast.success('Workspace deleted');
      router.push('/admin');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={save} className="glass p-6 space-y-5">
      <div>
        <label className="label mb-2 block">Name</label>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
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
            <input className="input font-mono flex-1" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="label mb-2 block">Logo URL (optional)</label>
          <input className="input" value={logo} onChange={(e) => setLogo(e.target.value)} placeholder="https://…" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label mb-2 block">Instagram handle</label>
          <input className="input" value={instagram} onChange={(e) => setInstagram(e.target.value)} />
        </div>
        <div>
          <label className="label mb-2 block">Facebook handle</label>
          <input className="input" value={facebook} onChange={(e) => setFacebook(e.target.value)} />
        </div>
      </div>
      <div>
        <label className="label mb-2 block">Website URL</label>
        <input className="input" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://…" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/5">
        <button type="button" onClick={deleteWorkspace} className="btn btn-danger" disabled={loading}>
          <Trash2 className="w-3.5 h-3.5" /> Delete workspace
        </button>
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Save changes
        </button>
      </div>
    </form>
  );
}
