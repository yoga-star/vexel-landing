import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import './portal.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['400', '600', '800'],
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-geist',
  weight: ['300', '400', '500', '600'],
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '600'],
});

export const metadata: Metadata = {
  title: 'Vexel Media Portal',
  description: 'Client portal for Vexel Media — content, approvals, assets.',
  robots: { index: false, follow: false },
};

export default function PortalRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`vexel-portal ${display.variable} ${sans.variable} ${mono.variable}`}
    >
      {children}
      <Toaster
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            background: 'rgba(15,15,15,0.95)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#fafafa',
            backdropFilter: 'blur(20px)',
          },
        }}
      />
    </div>
  );
}
