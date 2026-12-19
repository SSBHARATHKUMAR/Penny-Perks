import Link from 'next/link';
import { COMPANY } from '@/lib/content';

const COLS = [
  {
    title: 'Products',
    links: [
      { label: 'Penny Perks POS', href: '/products/pos' },
      { label: 'Penny Perks LMS', href: '/products/lms' },
      { label: 'All products', href: '/products' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Restaurants', href: '/solutions/restaurants' },
      { label: 'Education', href: '/solutions/education' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Team', href: '/team' },
      { label: 'Careers', href: '/careers' },
      { label: 'Customers', href: '/customers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Technology', href: '/technology' },
      { label: 'News', href: '/news' },
      { label: 'Blog', href: '/blog' },
      { label: 'Trust', href: '/trust' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Refund & cancellation', href: '/refunds' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-black text-paper border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 pt-16 pb-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr] lg:gap-16">
          <div>
            <p className="hud text-[#8A8A8A] mb-5">pennyperks.in</p>
            <p className="text-[15px] text-[#A8A8A8]">
              <a className="inline-flex min-h-[44px] items-center hover:text-white transition-colors" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {COLS.map((col) => (
              <div key={col.title}>
                <p className="hud text-[14px] text-[#777] mb-2">{col.title}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="inline-flex min-h-[44px] min-w-[44px] items-center text-[15px] text-[#B8B8B8] transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 sm:mt-24 border-t border-white/10 pt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <p className="text-[14px] leading-6 text-[#888] max-w-3xl">
            © 2026 Penny Perks. Udyam-registered MSME ({COMPANY.udyam}) · StartupTN {COMPANY.startupTN} · Made in Tamil Nadu, India.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 overflow-hidden select-none" aria-hidden="true">
          <p className="wordmark-shimmer display text-[clamp(3.5rem,13vw,14rem)] leading-[0.82] tracking-[-0.05em] text-[#F2F2F2]">
            <span className="wm-a">Penny</span> <span className="text-penny">Perks</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
