import type { Metadata } from 'next';
import StubPage from '@/components/layout/StubPage';

const BASE = 'https://www.vexelmedia.in';

export const metadata: Metadata = {
  title: 'Work — Case studies coming soon',
  description:
    'Selected projects from Vexel Media are on their way. Branding, web design, and performance campaigns that move numbers.',
  alternates: { canonical: `${BASE}/work` },
  openGraph: {
    type: 'website',
    url: `${BASE}/work`,
    title: 'Work — Vexel Media',
    description: 'Our portfolio is coming soon. Stay tuned.',
    siteName: 'Vexel Media',
  },
};

export default function WorkPage() {
  return <StubPage title="Our work is coming soon." eyebrow="Portfolio" />;
}
