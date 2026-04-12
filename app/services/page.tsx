import type { Metadata } from 'next';
import ServicesHero from '@/components/services/ServicesHero';
import PackagesSection from '@/components/services/PackagesSection';
import Estimator from '@/components/services/Estimator';
import AddOns from '@/components/services/AddOns';
import CtaBanner from '@/components/home/CtaBanner';
import { socialPackages, fullStackPackages, addOns, services } from '@/lib/data';

const BASE = 'https://www.vexelmedia.in';

export const metadata: Metadata = {
  title: 'Services & Pricing — Social, ads, SEO and web from ₹15K/month',
  description:
    'Transparent pricing for social media management, Meta & Google ads, SEO, branding, and web design. Retainers from ₹15K/month. Based in Bengaluru.',
  keywords: [
    'social media agency pricing Bengaluru',
    'Meta ads pricing India',
    'Google ads agency India',
    'SEO agency Bengaluru',
    'branding agency pricing',
    'web design pricing India',
  ],
  alternates: { canonical: `${BASE}/services` },
  openGraph: {
    type: 'website',
    url: `${BASE}/services`,
    title: 'Services & Pricing — Vexel Media',
    description:
      'Branding, social, ads, SEO and web. Transparent retainers from ₹15K/month, built for Bengaluru SMBs and D2C brands.',
    siteName: 'Vexel Media',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services & Pricing — Vexel Media',
    description: 'Transparent retainers from ₹15K/month.',
  },
};

export default function ServicesPage() {
  const offerCatalog = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Vexel Media — Services',
    url: `${BASE}/services`,
    provider: {
      '@type': 'Organization',
      name: 'Vexel Media',
      url: BASE,
    },
    itemListElement: [
      ...socialPackages.map((p) => ({
        '@type': 'Offer',
        name: `Social Media — ${p.name}`,
        price: p.price.replace(/[^0-9]/g, ''),
        priceCurrency: 'INR',
        description: p.summary,
      })),
      ...fullStackPackages.map((p) => ({
        '@type': 'Offer',
        name: `Full-Stack Marketing — ${p.name}`,
        price: p.price.replace(/[^0-9]/g, ''),
        priceCurrency: 'INR',
        description: p.summary,
      })),
      ...addOns.map((a) => ({
        '@type': 'Offer',
        name: a.title,
        description: a.desc,
        priceCurrency: 'INR',
      })),
    ],
  };

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Vexel Media — Disciplines',
    itemListElement: services.map((s, i) => ({
      '@type': 'Service',
      position: i + 1,
      name: s.title,
      description: s.desc,
      provider: { '@type': 'Organization', name: 'Vexel Media' },
      areaServed: { '@type': 'Country', name: 'India' },
    })),
  };

  return (
    <>
      <ServicesHero />
      <PackagesSection
        eyebrow="Social media retainers"
        title="Show up consistently. Grow predictably."
        description="Content systems that build audience, trust and revenue — so you're never staring at an empty content calendar again."
        tiers={socialPackages}
        bg="white"
      />
      <PackagesSection
        eyebrow="Full-stack marketing"
        title="Everything, under one roof."
        description="Social, paid, SEO, web and creative — coordinated by a single team so nothing slips through the cracks."
        tiers={fullStackPackages}
        bg="gray"
      />
      <Estimator />
      <AddOns />
      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalog) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
    </>
  );
}
