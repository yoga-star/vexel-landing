import type { Metadata } from 'next';
import AboutHero from '@/components/about/AboutHero';
import Story from '@/components/about/Story';
import Values from '@/components/about/Values';
import Founder from '@/components/about/Founder';
import ToolsStrip from '@/components/about/ToolsStrip';
import CtaBanner from '@/components/home/CtaBanner';
import { founder } from '@/lib/data';

const BASE = 'https://www.vexelmedia.in';

export const metadata: Metadata = {
  title: 'About — A Bengaluru studio built on craft and curiosity',
  description:
    'Vexel Media is a design-first creative studio in Bengaluru blending editorial craft with the rigour of performance marketing. Meet the team and our story.',
  keywords: [
    'Vexel Media team',
    'creative studio Bengaluru',
    'design agency India',
    'founder Arjun Vexel',
  ],
  alternates: { canonical: `${BASE}/about` },
  openGraph: {
    type: 'website',
    url: `${BASE}/about`,
    title: 'About — Vexel Media',
    description:
      'A small, senior-led studio in Bengaluru blending editorial design with performance marketing.',
    siteName: 'Vexel Media',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About — Vexel Media',
    description: 'A Bengaluru studio built on craft and curiosity.',
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${BASE}/about`,
    name: 'About Vexel Media',
    mainEntity: {
      '@type': 'Organization',
      name: 'Vexel Media',
      url: BASE,
      foundingLocation: { '@type': 'Place', name: 'Bengaluru, India' },
      founder: {
        '@type': 'Person',
        name: founder.name,
        jobTitle: founder.role,
      },
      description:
        'Design-first creative studio from Bengaluru blending editorial design with performance marketing.',
    },
  };

  return (
    <>
      <AboutHero />
      <Story />
      <Values />
      <Founder />
      <ToolsStrip />
      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
    </>
  );
}
