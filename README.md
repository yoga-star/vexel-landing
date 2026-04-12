# Vexel Media

A cinematic, design-first marketing site for Vexel Media — a Bengaluru-based creative and digital marketing studio.

Built with **Next.js 14** (App Router) + **Tailwind CSS** + **GSAP** + **Lenis** + **Framer Motion**.

## Phase 1: Landing page

This is Phase 1 of the build — a fully-polished home page (hero, ticker, clients, services, featured work, stats, CTA) with shared foundation (smooth scroll, custom cursor, page transitions, nav, footer). Other pages render a "coming soon" stub.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Environment

For Phase 2 (contact form), copy `.env.local.example` → `.env.local` and add your Formspree form ID:

```
NEXT_PUBLIC_FORMSPREE_ID=your_form_id
```

## Structure

```
app/                    Next.js App Router pages
components/
  layout/               Nav, Footer, SmoothScroll, Cursor, PageTransition
  ui/                   MagneticButton, Marquee, SplitText, Counter, ParallaxImage, RevealOnScroll
  home/                 Home page sections
lib/                    Data and images
public/                 Static assets (logo, favicon)
```

## Brand tokens

- White: `#FFFFFF`
- Orange: `#FF5B1F`
- Ink: `#0E0E0E`
- Muted: `#6B6B6B`
- Display font: Clash Display (via Fontshare)
- Body font: Satoshi (via Fontshare)

## Deployment

1. Push to GitHub
2. Import into Vercel (auto-detects Next.js)
3. Add `NEXT_PUBLIC_FORMSPREE_ID` as env var (Phase 2)
4. Custom domain via Vercel DNS
