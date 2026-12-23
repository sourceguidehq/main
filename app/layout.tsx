import type { Metadata, Viewport } from 'next';
import { Overpass } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import Navbar from '@/comps/navbar';
import Footer from '@/comps/Footer';
import { site } from '@/lib/site';
import './globals.css';

// Drawn after the lettering on road signs, and open source itself.
// One variable file covers every weight.
const overpass = Overpass({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-overpass',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: open source for all`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: '/favicon.svg' },
  openGraph: { siteName: site.name, type: 'website' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a131b' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;

  return (
    <html lang="en" className={overpass.variable}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-brand px-4 py-2 text-brand-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <Script id="google-analytics">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
