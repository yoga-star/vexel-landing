import type { Metadata } from 'next';
import ContactHero from '@/components/contact/ContactHero';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import Faq from '@/components/contact/Faq';
import { faqs } from '@/lib/data';

const BASE = 'https://www.vexelmedia.in';

export const metadata: Metadata = {
  title: 'Contact — Let\u2019s build your next project',
  description:
    'Start a project with Vexel Media. Email hello@vexelmedia.in, WhatsApp us, or drop a brief through the form — we reply within one working day.',
  keywords: [
    'contact Vexel Media',
    'hire creative studio Bengaluru',
    'digital marketing agency contact India',
    'design studio Bengaluru contact',
  ],
  alternates: { canonical: `${BASE}/contact` },
  openGraph: {
    type: 'website',
    url: `${BASE}/contact`,
    title: 'Contact — Vexel Media',
    description:
      'Let\u2019s talk. Tell us about your brand and we\u2019ll reply within one working day.',
    siteName: 'Vexel Media',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact — Vexel Media',
    description: 'Let\u2019s build something unforgettable.',
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${BASE}/contact`,
    name: 'Contact Vexel Media',
    mainEntity: {
      '@type': 'Organization',
      name: 'Vexel Media',
      url: BASE,
      email: 'hello@vexelmedia.in',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: 'hello@vexelmedia.in',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Kannada'],
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <>
      <ContactHero />
      <section className="relative bg-brand-white py-8 md:py-16">
        <div className="vx-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5 lg:pt-6">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
      <Faq />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
