'use client';

import { useState } from 'react';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
import Marquee from '@/components/Marquee';
import { WHY, TESTIMONIALS, SUPPORTED_BY } from '@/lib/content';

const TRUST_ITEMS = [
  'Registered with StartupTN',
  'Udyam-registered MSME',
  'MongoDB for Startups',
  'Auth0 for Startups',
  'Notion for Startups',
  'Zoho for MSME',
];

export default function ProofClients() {
  const [tIndex, setTIndex] = useState(0);
  const total = TESTIMONIALS.length;

  return (
    <section data-scene="proof" className="inverted section-pad border-t border-black/10">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="mb-10 flex items-end justify-between gap-6 sm:mb-14">
            <h2 data-velocity className="display max-w-[900px] text-[#111]">Customers</h2>
            <span className="hud hidden text-[14px] tabular-nums sm:block">
              <span className="text-[#111]">{String(tIndex + 1).padStart(2, '0')}</span>
              <span className="opacity-40"> / </span>
              <span>{String(total).padStart(2, '0')}</span>
            </span>
          </div>
        </Reveal>

        <div className="mb-14 grid gap-px border border-black/10 bg-black/10 sm:mb-18 md:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.04}>
              <div className="h-full min-h-[180px] bg-[#F4F4F2] p-6 sm:p-7">
                <p className="hud mb-5 text-[14px] "><span className="opacity-40">0{i + 1}</span></p>
                <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em] text-[#111] sm:text-[22px]">{w.title}</h3>
                <p className="mt-3 text-[16px] leading-7 text-[#555]">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid items-start gap-10 border-t border-black/10 pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 sm:pt-14">
          <Reveal>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setTIndex((tIndex - 1 + total) % total)} className="pill !px-4 !py-3" aria-label="Previous testimonial">←</button>
              <button type="button" onClick={() => setTIndex((tIndex + 1) % total)} className="pill !px-4 !py-3" aria-label="Next testimonial">→</button>
              <span className="hud ml-2 text-[14px] tabular-nums sm:hidden">{String(tIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
            </div>
          </Reveal>
          <Reveal>
            <div className="min-h-[180px]">
              <Placeholder>[Quote]</Placeholder>
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <Placeholder>[Name]</Placeholder>
                <Placeholder>[Restaurant]</Placeholder>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Trust: one marquee */}
        <div className="mt-14 overflow-hidden border-t border-black/10 pt-8 sm:mt-18">
          <Marquee slow>
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                {SUPPORTED_BY.map((s) => (
                  <span key={s.name + dup} className="flex items-center gap-3 whitespace-nowrap">
                    {s.logo ? <img src={s.logo} alt="" className="h-6 w-auto object-contain opacity-70" width={96} height={24} loading="lazy" /> : null}
                    <span className="text-[14px] text-[#333]">{s.name}</span>
                    <span className="text-[#999]" aria-hidden="true">+</span>
                  </span>
                ))}
                {TRUST_ITEMS.slice(0, 2).map((t) => (
                  <span key={t + dup} className="flex items-center gap-10 whitespace-nowrap">
                    <span className="text-[14px] text-[#333]">{t}</span>
                    <span className="text-[#999]" aria-hidden="true">+</span>
                  </span>
                ))}
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
