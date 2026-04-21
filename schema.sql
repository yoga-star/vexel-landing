-- ============================================================
-- Vexel Media Client Portal — Database Schema
-- Run this in the Supabase SQL Editor after creating your project.
-- ============================================================

-- Workspaces (one per client business)
create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  logo_url text,
  primary_color text default '#FF5B1F',
  instagram_handle text,
  facebook_handle text,
  website_url text,
  created_at timestamptz default now()
);

-- Members of each workspace (by email)
create table if not exists workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  email text not null,
  role text not null default 'member' check (role in ('owner', 'member')),
  invited_at timestamptz default now(),
  unique(workspace_id, email)
);
create index if not exists idx_workspace_members_email on workspace_members(email);

-- Manual channel stats (time-series)
create table if not exists channel_stats (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  recorded_for_week_starting date not null,
  instagram_followers int,
  instagram_growth_weekly int,
  facebook_followers int,
  website_visitors int,
  top_post_url text,
  top_post_reach int,
  top_post_thumbnail_url text,
  notes text,
  recorded_at timestamptz default now(),
  unique(workspace_id, recorded_for_week_starting)
);

-- Content posts
create table if not exists content_posts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  scheduled_date date not null,
  scheduled_time time,
  channel text not null check (channel in ('instagram', 'facebook', 'both')),
  post_type text not null check (post_type in ('post', 'reel', 'story', 'carousel')),
  caption text default '',
  hashtags text default '',
  media_urls text[] default '{}',
  status text not null default 'draft' check (status in ('draft', 'awaiting_approval', 'changes_requested', 'approved', 'published', 'rejected')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_content_posts_workspace_date on content_posts(workspace_id, scheduled_date);
create index if not exists idx_content_posts_workspace_status on content_posts(workspace_id, status);

-- Post comments and change requests
create table if not exists post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references content_posts(id) on delete cascade,
  author_email text not null,
  message text not null,
  is_change_request boolean default false,
  created_at timestamptz default now()
);
create index if not exists idx_post_comments_post on post_comments(post_id);

-- Urgent requests from clients
create table if not exists urgent_requests (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  requested_by_email text not null,
  title text not null,
  description text,
  priority text not null default 'medium' check (priority in ('low', 'medium', 'urgent')),
  due_date date,
  status text not null default 'new' check (status in ('new', 'in_progress', 'done')),
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_urgent_requests_workspace_status on urgent_requests(workspace_id, status);

-- Asset library
create table if not exists assets (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  file_name text not null,
  file_url text not null,
  file_type text not null,
  file_size_bytes bigint,
  category text default 'other' check (category in ('poster', 'reel', 'story', 'document', 'other')),
  month_year text not null,
  thumbnail_url text,
  uploaded_by_email text not null,
  created_at timestamptz default now()
);
create index if not exists idx_assets_workspace_month on assets(workspace_id, month_year);

-- Activity log
create table if not exists activity_log (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  actor_email text not null,
  action text not null,
  object_type text,
  object_id uuid,
  description text,
  created_at timestamptz default now()
);
create index if not exists idx_activity_log_workspace_time on activity_log(workspace_id, created_at desc);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table channel_stats enable row level security;
alter table content_posts enable row level security;
alter table post_comments enable row level security;
alter table urgent_requests enable row level security;
alter table assets enable row level security;
alter table activity_log enable row level security;

drop policy if exists "Members read their workspaces" on workspaces;
create policy "Members read their workspaces" on workspaces
  for select using (id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

drop policy if exists "Members read workspace_members of their workspaces" on workspace_members;
create policy "Members read workspace_members of their workspaces" on workspace_members
  for select using (workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

drop policy if exists "Members read their channel stats" on channel_stats;
create policy "Members read their channel stats" on channel_stats
  for select using (workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

drop policy if exists "Members read their posts" on content_posts;
create policy "Members read their posts" on content_posts
  for select using (workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

drop policy if exists "Members read post comments" on post_comments;
create policy "Members read post comments" on post_comments
  for select using (post_id in (select id from content_posts where workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email')));

drop policy if exists "Members write post comments" on post_comments;
create policy "Members write post comments" on post_comments
  for insert with check (
    post_id in (select id from content_posts where workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'))
    and author_email = auth.jwt() ->> 'email'
  );

drop policy if exists "Members read their requests" on urgent_requests;
create policy "Members read their requests" on urgent_requests
  for select using (workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

drop policy if exists "Members create requests" on urgent_requests;
create policy "Members create requests" on urgent_requests
  for insert with check (
    workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email')
    and requested_by_email = auth.jwt() ->> 'email'
  );

drop policy if exists "Members read their assets" on assets;
create policy "Members read their assets" on assets
  for select using (workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

drop policy if exists "Members read their activity" on activity_log;
create policy "Members read their activity" on activity_log
  for select using (workspace_id in (select workspace_id from workspace_members where email = auth.jwt() ->> 'email'));

-- ============================================================
-- Storage bucket setup (run manually in Dashboard or via SQL)
-- ============================================================
-- 1. In Supabase Dashboard → Storage → create a PRIVATE bucket named "assets"
-- 2. Then run the following policy:

-- drop policy if exists "Members can read workspace assets" on storage.objects;
-- create policy "Members can read workspace assets" on storage.objects
--   for select using (
--     bucket_id = 'assets'
--     and (split_part(name, '/', 1)) in (
--       select slug from workspaces where id in (
--         select workspace_id from workspace_members where email = auth.jwt() ->> 'email'
--       )
--     )
--   );
