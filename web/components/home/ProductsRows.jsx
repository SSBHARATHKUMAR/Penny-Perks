'use client';

import Link from 'next/link';
import { useState } from 'react';
import Reveal from '@/components/Reveal';
import RippleImage from '@/components/RippleImage';
import { POS, LMS } from '@/lib/content';

const PRODUCTS = [
  {
    no: '01',
    label: 'COUNTER',
    name: POS.name,
    badge: POS.badge,
    keywords: POS.keywords.join(' · '),
    desc: POS.rowDesc,
    href: '/products/pos',
    img: '/images/pos-screen-close.jpg',
    visual: { title: 'POS', lines: ['Offline billing', 'Waiter app', 'KOT print', 'GST reports'] },
  },
  {
    no: '02',
    label: 'CAMPUS',
    name: LMS.name,
    badge: LMS.badge,
    keywords: LMS.keywords.join(' · '),
    desc: LMS.rowDesc,
    href: '/products/lms',
    img: '/images/lms-dashboard.jpg',
    visual: { title: 'LMS', lines: ['Cataloguing', 'Issue & return', 'Smart search', 'Reports'] },
  },
];

function ProductVisual({ visual, active, img }) {
  return (
    <div className={`relative h-full min-h-[220px] w-full overflow-hidden rounded-sm rounded-2xl border border-white/[0.08] bg-[#111113] transition-all duration-500 lg:min-h-[280px] ${active ? 'opacity-100' : 'opacity-50'}`}>
      <RippleImage src={img} alt={`${visual.title} interface preview`} className="absolute inset-0 h-full w-full" imgClassName="opacity-80" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(159,196,255,0.14), transparent 55%), linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.65))' }} />
      <div className="pointer-events-none relative flex h-full min-h-[220px] flex-col justify-between p-5 sm:p-6 lg:min-h-[280px]">
        <div className="flex items-center justify-between">
          <span className="hud text-[14px] text-[#C8C8C8]">{visual.title}</span>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#9FC4FF]/70" />
          </span>
        </div>
        <div className="mt-8 space-y-2">
          {visual.lines.map((l, i) => (
            <div key={l} className="flex items-center gap-3">
              <span className="hud w-5 text-[14px] text-[#777]">0{i + 1}</span>
              <span className="text-[14px] text-[#E0E0E0] sm:text-[14px]">{l}</span>
              <span className="ml-auto h-px max-w-[120px] flex-1 bg-white/15" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsRows() {
  const [active, setActive] = useState(0);

  return (
    <section data-scene="products" className="bg-black text-paper section-pad border-t border-white/10">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <h2 data-velocity className="display text-[clamp(1.9rem,5.5vw,5rem)]">Products</h2>
          </div>
        </Reveal>

        <div className="border-t border-white/10">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.05}>
              <Link
                href={p.href}
                data-cursor-view
                className="group grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-10 border-b border-white/10 py-8 sm:py-10 lg:py-12 items-start"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <span className="hud text-[14px] text-[#777]">{p.no} · {p.label}</span>
                    <span className="inline-flex items-center rounded-full border border-white/15 px-3 py-1 hud text-[14px] text-[#CFCFCF]">
                      {p.badge}
                    </span>
                  </div>
                  <h3 className="display text-[clamp(1.8rem,4.6vw,4.2rem)] text-paper transition-colors group-hover:text-white">
                    {p.name}
                  </h3>
                  <p className="mt-5 max-w-[560px] text-[16px] leading-7 text-[#AFAFAF]">{p.desc}</p>
                  <p className="mt-5 text-[14px] tracking-[0.01em] text-[#8A8A8A] italic">{p.keywords}</p>
                  <div className="mt-7 inline-flex items-center gap-3 text-[14px] text-paper">
                    <span className="border-b border-white/30 pb-0.5 group-hover:border-white transition-colors">See it in action</span>
                    <span className="arrow inline-block transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true">→</span>
                  </div>
                </div>
                <div className="min-h-[220px] lg:min-h-[280px]" data-velocity data-velocity-blur>
                  <ProductVisual visual={p.visual} active={active === i} img={p.img} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
