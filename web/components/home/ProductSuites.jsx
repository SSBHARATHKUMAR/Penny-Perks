import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Tilt from '@/components/Tilt';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { POS, LMS } from '@/lib/content';

const SUITES = [
  {
    code: 'PP-01',
    name: POS.name,
    badge: POS.badge,
    desc: POS.rowDesc,
    href: '/products/pos',
    img: '/images/pos-screen-close.jpg',
    alt: 'Penny Perks POS billing screen',
    tags: POS.keywords,
    meta: 'Restaurant counters',
  },
  {
    code: 'PP-02',
    name: LMS.name,
    badge: LMS.badge,
    desc: LMS.rowDesc,
    href: '/products/lms',
    img: '/images/lms-dashboard.jpg',
    alt: 'Penny Perks LMS library dashboard',
    tags: LMS.keywords,
    meta: 'School and college libraries',
  },
];

export default function ProductSuites() {
  return (
    <section data-scene="products" className="section-pad relative border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="02">Product suites</SectionLabel>
            <MaskReveal
              as="h2"
              className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
              lines={[<>One core. Two suites.</>]}
            />
          </div>
          <p className="hud hud-deco max-w-[30ch] text-[#55555A] sm:text-right">
            Offline-first software for every counter.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {SUITES.map((s, i) => (
            <Reveal key={s.code} delay={i * 0.06}>
              <Tilt as="article" max={5} className="h-full">
                <Link
                  href={s.href}
                  className="hover-card glass-card group flex h-full flex-col p-6 sm:p-8"
                  data-cursor-label="View"
                >
                  <span className="hover-overlay" aria-hidden="true" />
                  <div className="hover-content flex h-full flex-col">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-penny">{s.code}</span>
                      <span className="hud rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#C9C9CE] swap swap-border">
                        {s.badge}
                      </span>
                    </div>

                    <div className="img-reveal relative mt-6 h-[170px] overflow-hidden rounded-xl border border-white/10 sm:h-[210px]">
                      <Image
                        src={s.img}
                        alt={s.alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 90vw"
                        className="object-cover opacity-60"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/20 to-transparent" aria-hidden="true" />
                      <span className="hud absolute bottom-3 left-3 text-[11px] text-[#C9C9CE]">{s.meta}</span>
                    </div>

                    <h3 className="mt-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.025em] text-paper swap">
                      {s.name}
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[15px] leading-6 text-[#A6A6AC] swap swap-dim">{s.desc}</p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                      <ul className="flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <li key={t} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8F96] swap swap-dim">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-2 text-[14px] text-paper swap">
                        See it in action
                        <span className="arrow" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
