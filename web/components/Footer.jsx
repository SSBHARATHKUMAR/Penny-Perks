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
      { label: 'All solutions', href: '/solutions' },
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

const EMAILS = [
  { label: 'Help', email: COMPANY.emails.help },
  { label: 'Careers', email: COMPANY.emails.hr },
  { label: 'CEO', email: COMPANY.emails.ceo },
  { label: 'Chair', email: COMPANY.emails.chair },
];

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-[#0A0A0B] text-paper">
      <div className="mx-auto max-w-[1320px] px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div>
            <Link href="/" className="hud inline-flex min-h-[48px] items-center text-[#9A9A9F] hover:text-white">
              pennyperks.in
            </Link>
            <p className="mt-2 max-w-[26ch] text-[15px] leading-6 text-[#77777D]">
              Software for businesses big software forgot.
            </p>
            <div className="btn-row mt-6">
              <Link href="/contact" className="btn btn-primary btn-md">
                Book a demo <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="mt-8 space-y-1">
              {EMAILS.map((e) => (
                <li key={e.email} className="flex items-baseline gap-3">
                  <span className="hud w-16 shrink-0 text-[11px] text-[#55555A]">{e.label}</span>
                  <a
                    className="inline-flex min-h-[48px] items-center text-[14px] text-[#B9B9BE] transition-colors hover:text-white"
                    href={`mailto:${e.email}`}
                  >
                    {e.email}
                  </a>
                </li>
              ))}
              <li className="flex items-baseline gap-3">
                <span className="hud w-16 shrink-0 text-[11px] text-[#55555A]">WhatsApp</span>
                <a
                  className="inline-flex min-h-[48px] items-center text-[14px] text-[#B9B9BE] transition-colors hover:text-white"
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {COMPANY.whatsapp}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {COLS.map((col) => (
              <div key={col.title}>
                <p className="hud mb-3 text-[#6E6E74]">{col.title}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-flex min-h-[48px] min-w-[48px] items-center text-[14px] text-[#B9B9BE] transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-6 lg:flex-row lg:items-end lg:justify-between sm:mt-20">
          <p className="max-w-3xl text-[14px] leading-6 text-[#77777D]">
            © 2026 Penny Perks. Udyam-registered MSME ({COMPANY.udyam}) · StartupTN {COMPANY.startupTN} · Made in Tamil Nadu, India.
          </p>
          <p className="hud text-[11px] text-[#55555A]">Registered office · Tamil Nadu, India</p>
        </div>

        <div className="mt-10 select-none overflow-hidden sm:mt-14" aria-hidden="true">
          <p className="wordmark-shimmer display text-[clamp(3.5rem,13vw,14rem)] leading-[0.82] tracking-[-0.045em] text-[#F4F3F0]">
            <span className="wm-a">Penny</span> <span className="serif-accent text-penny">Perks</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
