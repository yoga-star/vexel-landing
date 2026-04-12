import type { Metadata } from 'next';
import './globals.css';
import SmoothScroll from '@/components/layout/SmoothScroll';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import Cursor from '@/components/layout/Cursor';
import PageTransition from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.vexelmedia.in'),
  title: {
    default: 'Vexel Media — Design-first growth for modern brands',
    template: '%s · Vexel Media',
  },
  description:
    'Vexel Media is a Bengaluru-based creative studio blending bold design, performance marketing, and AI to scale ambitious brands. Branding, social, Meta & Google ads, SEO and web.',
  keywords: [
    'design agency Bengaluru',
    'creative studio India',
    'digital marketing agency Bengaluru',
    'performance marketing India',
    'Meta ads agency',
    'Google ads agency',
    'branding agency',
    'web design Bengaluru',
    'social media agency',
    'SEO agency Bengaluru',
  ],
  authors: [{ name: 'Vexel Media', url: 'https://www.vexelmedia.in' }],
  creator: 'Vexel Media',
  publisher: 'Vexel Media',
  category: 'Creative Services',
  alternates: {
    canonical: 'https://www.vexelmedia.in',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.vexelmedia.in',
    siteName: 'Vexel Media',
    title: 'Vexel Media — Design-first growth for modern brands',
    description:
      'We blend bold design, performance marketing, and AI to scale ambitious businesses. Based in Bengaluru, India.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vexel Media — Design-first growth for modern brands',
    description:
      'We blend bold design, performance marketing, and AI to scale ambitious businesses.',
    creator: '@vexelmedia',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="has-custom-cursor">
      <body className="bg-brand-white text-brand-ink antialiased">
        <SmoothScroll>
          <Cursor />
          <Nav />
          <PageTransition>
            <main id="main">{children}</main>
          </PageTransition>
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              '@id': 'https://www.vexelmedia.in/#organization',
              name: 'Vexel Media',
              alternateName: 'Vexel',
              url: 'https://www.vexelmedia.in',
              logo: {
                '@type': 'ImageObject',
                url: 'https://www.vexelmedia.in/logo.svg',
                width: 240,
                height: 64,
              },
              description:
                'Design-first creative studio in Bengaluru blending bold design, performance marketing, and AI to scale ambitious brands.',
              foundingDate: '2024',
              slogan: 'Design-first growth for modern brands',
              sameAs: [
                'https://instagram.com/vexelmedia',
                'https://linkedin.com/company/vexelmedia',
                'https://twitter.com/vexelmedia',
                'https://behance.net/vexelmedia',
                'https://dribbble.com/vexelmedia',
              ],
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
              areaServed: {
                '@type': 'Country',
                name: 'India',
              },
              knowsAbout: [
                'Branding',
                'Graphic Design',
                'Web Design',
                'Social Media Marketing',
                'Meta Ads',
                'Google Ads',
                'SEO',
                'Content Marketing',
                'UGC Video',
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': 'https://www.vexelmedia.in/#website',
              url: 'https://www.vexelmedia.in',
              name: 'Vexel Media',
              publisher: { '@id': 'https://www.vexelmedia.in/#organization' },
              inLanguage: 'en-IN',
            }),
          }}
        />
      </body>
    </html>
  );
}
