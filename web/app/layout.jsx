import './globals.css';
import { Bricolage_Grotesque, Instrument_Serif } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Script from 'next/script';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Shell from '@/components/Shell';
import { COMPANY } from '@/lib/content';

// Display: Bricolage Grotesque (variable, optical size axis).
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

// Accent: one italic serif word per headline, used sparingly.
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

// Body + labels: Geist / Geist Mono (self-hosted by the `geist` package).
const body = GeistSans;
const mono = GeistMono;

// Alternative pair to try: Sora (display) + Manrope (body).
// Swap the import above for `Sora, Manrope` from next/font/google and set
// --font-display / --font-body accordingly in globals.css.

export const metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: 'Penny Perks · Offline-first software for restaurants and campuses',
    template: '%s · Penny Perks',
  },
  description: 'Simple, affordable software that works offline with 1 day setup. Penny Perks POS is live in 5 restaurant outlets in Tamil Nadu. Book a free demo.',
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
    description: 'Simple, affordable software that works offline with 1 day setup.',
    images: ['/opengraph-image'],
  },
  robots: { index: true, follow: true },
  other: { 'theme-color': '#0A0A0B' },
};

export default function RootLayout({ children }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    url: COMPANY.url,
    email: COMPANY.emails.help,
    logo: `${COMPANY.url}/images/logo-pp.png`,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: COMPANY.emails.help,
        telephone: COMPANY.whatsappTel,
        areaServed: 'IN',
        availableLanguage: ['English', 'Tamil'],
      },
    ],
    sameAs: [COMPANY.linkedin],
    identifier: [
      { '@type': 'PropertyValue', name: 'Udyam', value: COMPANY.udyam },
      { '@type': 'PropertyValue', name: 'StartupTN', value: COMPANY.startupTN },
    ],
  };

  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${body.variable} ${mono.variable}`}>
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
