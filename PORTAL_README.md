# Vexel Media — Client Portal

A multi-tenant client portal added on top of the existing Vexel Media marketing site.
Lives at `/login`, `/portal/*`, and `/admin/*`. The marketing site at `/`, `/work`,
`/services`, `/about`, `/contact` is untouched.

Built on the `feat/client-portal` branch.

---

## Stack

- **Framework:** Next.js 14 (App Router, already in use)
- **Database:** Supabase Postgres with Row Level Security
- **Auth:** Supabase Auth — magic link only (no passwords)
- **Storage:** Supabase Storage (private bucket `assets`)
- **Email:** Resend (`portal@vexelmedia.in`, reply-to `hello@vexelmedia.in`)
- **Styling:** Tailwind CSS, dark glassmorphic theme isolated to the portal scope

---

## Features

### For clients (workspace members)
- **Dashboard** — live channel snapshot (IG/FB/website/top post), urgent request CTA, recent activity
- **30-day calendar** — monthly grid, status-bordered thumbnails, filter pills, mobile-friendly
- **Post approval flow** — Approve / Request Changes / Reject with comment thread
- **Urgent requests** — title, description, priority, due date; admin is emailed
- **Asset library** — filter by month & type, preview, download, bulk ZIP export

### For admin (you — `ADMIN_EMAIL`)
- **All workspaces** overview with live counters (awaiting approvals, urgent requests, assets)
- **Create / edit / delete workspaces** with accent color, social handles, website
- **Member management** per workspace
- **Weekly stats entry** — populates client snapshot
- **Post editor** — drag-drop media with auto-compression, schedule, caption, hashtags
- **Library uploader** — drag-drop multiple files, month/category tagging
- **Request detail** — update status, add notes, trigger client email

---

## One-time setup

### 1. Install dependencies

```bash
npm install
# or
pnpm install
```

### 2. Create a Supabase project

1. Go to <https://supabase.com> → **New project**
2. Note your Project URL and anon/service-role keys (Project settings → API)

### 3. Run the database schema

1. Open Supabase → **SQL Editor**
2. Paste the contents of [`schema.sql`](./schema.sql) → **Run**
3. This creates every table, index, and RLS policy

### 4. Create the storage bucket

1. Supabase → **Storage** → **New bucket**
2. Name: `assets`, **Private**, no size cap needed
3. Leave policies empty for now — the portal uploads via the service role key

### 5. Set up Resend for email

1. Go to <https://resend.com> → sign up
2. **Domains → Add domain** → `vexelmedia.in`
3. Add the DNS records Resend gives you to your DNS provider (Vercel DNS, Hostinger, etc.)
4. Wait for verification (usually <10 min)
5. **API Keys → Create API Key**

### 6. Environment variables

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ…
SUPABASE_SERVICE_ROLE_KEY=eyJ…
ADMIN_EMAIL=yogamn45@gmail.com        # your email
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
RESEND_FROM_EMAIL=portal@vexelmedia.in
RESEND_REPLY_TO=hello@vexelmedia.in
```

Also set the **same** variables on Vercel → **Project Settings → Environment Variables**
before deploying.

### 7. Supabase Auth redirect URLs

Supabase → **Authentication → URL Configuration**:

- **Site URL:** `https://www.vexelmedia.in`
- **Redirect URLs:** add both:
  - `http://localhost:3000/auth/callback`
  - `https://www.vexelmedia.in/auth/callback`

### 8. Seed the demo workspace (optional but recommended)

```bash
npm run seed:portal
```

This creates `Demo Client` (`/portal/demo-client`) with sample posts, requests,
and assets so you can test immediately.

### 9. Run the app

```bash
npm run dev
```

- Marketing site: http://localhost:3000
- Portal login: http://localhost:3000/login

Sign in with `ADMIN_EMAIL` → you go to `/admin`. Sign in with `demo@example.com`
(already seeded) → you go to `/portal/demo-client`.

---

## Daily flow

### Adding a new client
1. `/admin` → **New workspace**
2. Enter name, slug, accent color, social handles, member emails
3. Client hits `/login`, enters their email, clicks link in email — done

### Publishing a post for approval
1. `/admin/workspaces/<slug>/posts/new`
2. Drop media, write caption, schedule → **Save & send for approval**
3. Client gets email → approves or requests changes
4. You get email back with their decision

### Updating weekly stats
1. `/admin/workspaces/<slug>/stats`
2. Enter Monday's date, plug in the numbers, save
3. Client's dashboard updates instantly

### Delivering final assets
1. `/admin/workspaces/<slug>/library/upload`
2. Drag files in, pick category & month, **Save to library**
3. Every member gets an email that new files are ready

---

## Files added

```
middleware.ts                                  # portal auth gate
schema.sql                                     # run once in Supabase
scripts/seed-portal.ts                         # demo data
PORTAL_README.md                               # this file

app/(portal)/
  layout.tsx                                   # portal-scoped layout + fonts + toaster
  portal.css                                   # dark theme, scoped to .vexel-portal
  login/page.tsx
  auth/callback/route.ts
  auth/signout/route.ts
  no-access/page.tsx
  picker/page.tsx
  portal/[slug]/
    layout.tsx
    page.tsx                                   # dashboard
    calendar/page.tsx
    posts/[id]/page.tsx
    requests/page.tsx
    library/page.tsx
  admin/
    layout.tsx
    page.tsx
    workspaces/new/page.tsx
    workspaces/[slug]/
      page.tsx
      members/page.tsx
      stats/page.tsx
      posts/new/page.tsx
      posts/[id]/edit/page.tsx
      library/upload/page.tsx
      requests/[id]/page.tsx

app/api/portal/                                # all server routes
  posts/route.ts
  posts/[id]/route.ts
  posts/[id]/status/route.ts
  posts/[id]/comments/route.ts
  requests/route.ts
  requests/[id]/route.ts
  workspaces/route.ts
  workspaces/[slug]/route.ts
  workspaces/[slug]/members/route.ts
  workspaces/[slug]/stats/route.ts
  workspaces/[slug]/assets/route.ts
  upload/route.ts
  zip/route.ts

lib/portal/                                    # types, utils, supabase, auth, email
components/portal/                             # all portal UI components
```

## Files modified (minimal, additive)

- `components/layout/Nav.tsx` — replaced the Book-a-Call CTA with a **Client Login** button
- `components/layout/MobileMenu.tsx` — added Client Login in the mobile menu
- `package.json` — added portal deps (nothing removed)
- `tailwind.config.ts` — added portal tokens alongside existing brand tokens (nothing renamed)
- `.env.example` — created (didn't exist before) with both new and existing envs

---

## Manual setup checklist

- [ ] `npm install`
- [ ] Supabase project created
- [ ] `schema.sql` executed in Supabase SQL Editor
- [ ] Supabase Storage bucket `assets` created (Private)
- [ ] Supabase Auth → Site URL + Redirect URLs configured
- [ ] Resend account created, `vexelmedia.in` domain verified
- [ ] `.env.local` filled (and same vars added on Vercel)
- [ ] `npm run seed:portal` (optional demo data)
- [ ] `npm run dev` → visit `/login`
- [ ] Try logging in with `ADMIN_EMAIL` → `/admin` loads
- [ ] Try logging in with `demo@example.com` → `/portal/demo-client` loads
- [ ] Approve a post on the demo workspace — check your admin inbox for the email
