'use client';

import { useState } from 'react';
import Link from 'next/link';
import Magnetic from '@/components/Magnetic';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { COMPANY, CONTACT } from '@/lib/content';

const BADGES = [
  { label: 'StartupTN-registered', sub: COMPANY.startupTN },
  { label: 'Udyam-registered MSME', sub: COMPANY.udyam },
  { label: 'Made in Tamil Nadu', sub: 'India' },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = COMPANY.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section data-scene="contact" className="relative overflow-hidden border-t border-white/[0.08] section-pad">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 55% 48% at 68% 38%, rgba(255,106,26,0.14), transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-[1320px]">
        <SectionLabel index="09">Closing</SectionLabel>

        <MaskReveal
          as="h2"
          className="mt-6 max-w-[17ch] font-display text-[clamp(2.4rem,7.6vw,7rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-paper"
          lines={[
            <>See Penny Perks POS</>,
            <>in your <span className="serif-accent text-penny">restaurant.</span></>,
          ]}
        />

        <p className="mt-7 max-w-[52ch] text-[17px] leading-8 text-[#A6A6AC] sm:text-[19px]">
          {CONTACT.closingSub}
        </p>
        <p className="mt-3 text-[15px] text-[#77777D]">{CONTACT.closingStrip}</p>

        <div className="btn-row mt-10">
          <Magnetic strength={0.18} className="btn-slot">
            <Link href="/contact" className="btn btn-primary btn-md">
              Book a demo <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <a href={`mailto:${COMPANY.email}`} className="btn btn-secondary btn-md">
            Email us <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <button type="button" onClick={copy} className="btn btn-secondary btn-md">
            {copied ? 'Email copied ✓' : 'Copy email'}
          </button>
        </div>

        <ul className="mt-12 flex flex-wrap gap-3">
          {BADGES.map((b) => (
            <li key={b.label} className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-penny" aria-hidden="true" />
              <span className="whitespace-nowrap text-[14px] text-[#C9C9CE]">{b.label}</span>
              <span className="hud hidden text-[11px] text-[#66666C] sm:inline">{b.sub}</span>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Help', value: COMPANY.emails.help, href: `mailto:${COMPANY.emails.help}` },
            { label: 'Careers', value: COMPANY.emails.hr, href: `mailto:${COMPANY.emails.hr}` },
            { label: 'Leadership', value: COMPANY.emails.ceo, href: `mailto:${COMPANY.emails.ceo}` },
            { label: 'Social', value: 'LinkedIn ↗', href: COMPANY.linkedin, external: true },
          ].map((c) => (
            <div key={c.label}>
              <p className="hud mb-3 text-[#66666C]">{c.label}</p>
              <a
                className="inline-flex min-h-[48px] items-center text-[15px] text-[#C9C9CE] transition-colors hover:text-white"
                href={c.href}
                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {c.value}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
