/**
 * Seed one demo workspace with sample posts, requests, and assets.
 *
 * Usage:
 *   pnpm seed:portal
 *   npm run seed:portal
 *
 * Requires these env vars (loads .env.local automatically):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *   ADMIN_EMAIL  (used as the admin on activity log)
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Load .env.local if it exists, then .env
const envLocal = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocal)) dotenv.config({ path: envLocal });
else dotenv.config();

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'yogamn45@gmail.com';

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function ymd(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function monthKey(offsetMonths = 0): string {
  const d = new Date();
  d.setMonth(d.getMonth() + offsetMonths);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

async function main() {
  console.log('🌱 Seeding demo workspace…\n');

  // 1. Create or get workspace
  const slug = 'demo-client';
  let { data: ws } = await supabase
    .from('workspaces')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (!ws) {
    const { data: created, error } = await supabase
      .from('workspaces')
      .insert({
        slug,
        name: 'Demo Client',
        primary_color: '#FF5B1F',
        instagram_handle: '@demoagency',
        facebook_handle: 'demoagencyofficial',
        website_url: 'https://demo.example.com',
      })
      .select('*')
      .single();
    if (error) throw error;
    ws = created;
    console.log(`✓ Created workspace: ${ws.name} (/portal/${ws.slug})`);
  } else {
    console.log(`✓ Workspace already exists: ${ws.name}`);
  }

  // 2. Add admin + a demo member
  await supabase
    .from('workspace_members')
    .upsert(
      [
        { workspace_id: ws.id, email: ADMIN_EMAIL.toLowerCase(), role: 'owner' },
        { workspace_id: ws.id, email: 'demo@example.com', role: 'member' },
      ],
      { onConflict: 'workspace_id,email' }
    );
  console.log(`✓ Added 2 members (admin + demo@example.com)`);

  // 3. Weekly stats
  await supabase.from('channel_stats').upsert(
    {
      workspace_id: ws.id,
      recorded_for_week_starting: ymd(-7),
      instagram_followers: 12400,
      instagram_growth_weekly: 234,
      facebook_followers: 3200,
      website_visitors: 1820,
      top_post_url: 'https://instagram.com/p/demo',
      top_post_reach: 48500,
      top_post_thumbnail_url:
        'https://images.unsplash.com/photo-1626544827763-d516dce335e2?w=400',
    },
    { onConflict: 'workspace_id,recorded_for_week_starting' }
  );
  console.log(`✓ Recorded stats for last week`);

  // 4. Sample content posts
  const demoImg = (seed: number) =>
    `https://images.unsplash.com/photo-${1580000000000 + seed}?w=1200`;
  const realImages = [
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200',
    'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=1200',
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200',
    'https://images.unsplash.com/photo-1515387829-d8b8fa2d4f4b?w=1200',
    'https://images.unsplash.com/photo-1516796181074-bf453fbfa3e6?w=1200',
  ];

  const posts = [
    {
      scheduled_date: ymd(-3),
      channel: 'instagram',
      post_type: 'post',
      caption: 'Fresh branding, clean typography, and an orange so loud it lingers.',
      hashtags: '#brand #design #typography',
      status: 'published',
      media_urls: [realImages[0]],
    },
    {
      scheduled_date: ymd(-1),
      channel: 'both',
      post_type: 'carousel',
      caption: '3 signs your brand is due for a refresh — swipe to see.\n\nThe first is subtle; the third cost a client ₹4L in lost leads.',
      hashtags: '#brandstrategy #bengaluru #studio',
      status: 'approved',
      media_urls: [realImages[1], realImages[2]],
    },
    {
      scheduled_date: ymd(1),
      channel: 'instagram',
      post_type: 'reel',
      caption: 'Behind-the-scenes from our last photoshoot. Cheat sheet in the caption 👇',
      hashtags: '#bts #creative #shoot',
      status: 'awaiting_approval',
      scheduled_time: '18:30:00',
      media_urls: [realImages[3]],
    },
    {
      scheduled_date: ymd(2),
      channel: 'facebook',
      post_type: 'post',
      caption: 'Quick win for D2C founders: how we 3x\u2019d a client\u2019s add-to-cart rate in 14 days.',
      hashtags: '#d2c #ecommerce #growth',
      status: 'draft',
      media_urls: [realImages[4]],
    },
    {
      scheduled_date: ymd(5),
      channel: 'instagram',
      post_type: 'post',
      caption: 'Thursday mood — typography that feels inevitable.',
      hashtags: '#typography #design',
      status: 'changes_requested',
      media_urls: [realImages[5]],
    },
  ];

  for (const p of posts) {
    await supabase.from('content_posts').insert({ ...p, workspace_id: ws.id });
  }
  console.log(`✓ Inserted ${posts.length} sample posts`);

  // 5. Sample requests
  await supabase.from('urgent_requests').insert([
    {
      workspace_id: ws.id,
      requested_by_email: 'demo@example.com',
      title: 'Poster for tomorrow\u2019s webinar',
      description: 'Instagram story + feed post for our Nov 5 webinar on MBBS admissions.',
      priority: 'urgent',
      due_date: ymd(1),
      status: 'in_progress',
    },
    {
      workspace_id: ws.id,
      requested_by_email: 'demo@example.com',
      title: 'Update the site hero copy',
      description: 'The hero line feels dated. Can we explore 3 new options this week?',
      priority: 'medium',
      status: 'new',
    },
    {
      workspace_id: ws.id,
      requested_by_email: 'demo@example.com',
      title: 'Export logo as favicon',
      description: 'Need a 32x32 and 180x180 version for our website.',
      priority: 'low',
      status: 'done',
    },
  ]);
  console.log('✓ Inserted 3 sample requests');

  // 6. Sample assets (using Unsplash links)
  const mk = monthKey(0);
  const lk = monthKey(-1);
  const sampleAssets = [
    { cat: 'poster', name: 'launch-poster-v2.jpg', url: realImages[0], month: mk, size: 1_820_000 },
    { cat: 'reel', name: 'bts-reel.mp4', url: realImages[3], month: mk, size: 15_400_000 },
    { cat: 'story', name: 'sale-story-1.jpg', url: realImages[1], month: mk, size: 920_000 },
    { cat: 'story', name: 'sale-story-2.jpg', url: realImages[2], month: lk, size: 980_000 },
    { cat: 'document', name: 'brand-guidelines.pdf', url: realImages[5], month: lk, size: 2_450_000 },
    { cat: 'other', name: 'logo-variations.zip', url: realImages[4], month: lk, size: 8_200_000 },
  ];
  for (const a of sampleAssets) {
    await supabase.from('assets').insert({
      workspace_id: ws.id,
      file_name: a.name,
      file_url: a.url,
      file_type: a.name.endsWith('.mp4')
        ? 'video/mp4'
        : a.name.endsWith('.pdf')
        ? 'application/pdf'
        : a.name.endsWith('.zip')
        ? 'application/zip'
        : 'image/jpeg',
      file_size_bytes: a.size,
      category: a.cat,
      month_year: a.month,
      thumbnail_url: a.url,
      uploaded_by_email: ADMIN_EMAIL.toLowerCase(),
    });
  }
  console.log(`✓ Inserted ${sampleAssets.length} sample assets`);

  // 7. Seed activity log
  await supabase.from('activity_log').insert([
    {
      workspace_id: ws.id,
      actor_email: ADMIN_EMAIL.toLowerCase(),
      action: 'post_created',
      description: 'New reel sent for approval.',
    },
    {
      workspace_id: ws.id,
      actor_email: 'demo@example.com',
      action: 'request_created',
      description: 'demo@example.com raised an URGENT request: "Poster for tomorrow\u2019s webinar"',
    },
    {
      workspace_id: ws.id,
      actor_email: ADMIN_EMAIL.toLowerCase(),
      action: 'assets_uploaded',
      description: '3 new files added to the library.',
    },
  ]);
  console.log('✓ Seeded activity log');

  console.log('\n✓ Done. Log in with:', ADMIN_EMAIL, '— or demo@example.com for the client view.');
  console.log(`Visit /portal/${slug} or /admin/workspaces/${slug} after signing in.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
