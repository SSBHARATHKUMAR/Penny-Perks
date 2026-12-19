'use client';

import { useState } from 'react';
import Link from 'next/link';
import Magnetic from '@/components/Magnetic';
import Reveal from '@/components/Reveal';
import { COMPANY } from '@/lib/content';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = COMPANY.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section data-scene="contact" className="bg-black text-paper section-pad border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 40%, rgba(255,106,26,0.12), transparent 70%)' }} />
      <div className="mx-auto max-w-[1600px] relative">
        <Reveal>
          <h2 data-velocity className="display max-w-[18ch] text-[clamp(2.2rem,7vw,7rem)] leading-[1.02] tracking-[-0.04em]">
            See Penny Perks POS in your <span className="text-penny">restaurant.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.04}>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-8 text-[#B8B8B8] sm:text-[19px]">
            Book a 20-minute demo, free, at your outlet or online.
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-3 text-[16px] text-[#8A8A8A] sm:text-[17px]">
            Running a restaurant or a campus? Let&apos;s talk.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.2}>
            <Link href="/contact" className="pill pill-orange text-[15px] !px-7 !py-4">
              Book a demo <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <div className="flex items-center gap-3">
            <a href={`mailto:${COMPANY.email}`} className="inline-flex min-h-[44px] items-center border-b border-white/20 pb-0.5 text-[16px] text-[#D8D8D8] transition-colors hover:text-white sm:text-[18px]">
              {COMPANY.email}
            </a>
            <button type="button" onClick={copy} className="pill !px-4 !py-2.5 !text-[14px] ">
              {copied ? 'Email copied ✓' : 'Copy email'}
            </button>
          </div>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-8">
          <div>
            <p className="hud text-[14px] text-[#777] mb-3">Sales</p>
            <a className="text-[15px] text-[#CFCFCF] hover:text-white transition-colors" href={`mailto:${COMPANY.emails.sales}`}>{COMPANY.emails.sales}</a>
          </div>
          <div>
            <p className="hud text-[14px] text-[#777] mb-3">Careers</p>
            <a className="text-[15px] text-[#CFCFCF] hover:text-white transition-colors" href={`mailto:${COMPANY.emails.careers}`}>{COMPANY.emails.careers}</a>
          </div>
          <div>
            <p className="hud text-[14px] text-[#777] mb-3">Support</p>
            <a className="text-[15px] text-[#CFCFCF] hover:text-white transition-colors" href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a>
          </div>
          <div>
            <p className="hud text-[14px] text-[#777] mb-3">Social</p>
            <a className="pill !px-4 !py-2.5 !text-[14px] " href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
