import './globals.css';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Shell from '@/components/Shell';
import { COMPANY } from '@/lib/content';

const space = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: 'Penny Perks · Offline-first software for restaurants and campuses',
    template: '%s · Penny Perks',
  },
  description: 'Simple, affordable software that works offline. Penny Perks POS is live in 5 restaurant outlets in Tamil Nadu. Book a free demo.',
  applicationName: 'Penny Perks',
  keywords: ['Penny Perks', 'restaurant POS', 'offline POS', 'India', 'Tamil Nadu', 'billing software', 'GST POS', 'library management system'],
  authors: [{ name: 'Penny Perks' }],
  creator: 'Penny Perks',
  publisher: 'Penny Perks',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/images/logo-pp.png', type: 'image/png' }],
    apple: [{ url: '/images/logo-pp.png' }],
    shortcut: ['/images/logo-pp.png'],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: COMPANY.url,
    siteName: 'Penny Perks',
    title: 'Penny Perks · Offline-first software for restaurants and campuses',
    description: 'Simple, affordable software that works offline. Penny Perks POS is live in 5 restaurant outlets in Tamil Nadu.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Penny Perks · Run your business. Not your billing.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Penny Perks · Offline-first software for restaurants and campuses',
    description: 'Simple, affordable software that works offline and sets up in a day.',
    images: ['/opengraph-image'],
  },
  robots: { index: true, follow: true },
  other: { 'theme-color': '#000000' },
};

export default function RootLayout({ children }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: COMPANY.url,
    email: COMPANY.email,
    logo: `${COMPANY.url}/images/logo-pp.png`,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    sameAs: [COMPANY.linkedin],
    identifier: [
      { '@type': 'PropertyValue', name: 'Udyam', value: COMPANY.udyam },
      { '@type': 'PropertyValue', name: 'StartupTN', value: COMPANY.startupTN },
    ],
  };

  return (
    <html lang="en" className={`${space.variable} ${mono.variable}`}>
      <body className="bg-black text-paper antialiased">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Shell>
          <Nav />
          <main id="main" className="relative z-10">{children}</main>
          <Footer />
        </Shell>
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <Script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
