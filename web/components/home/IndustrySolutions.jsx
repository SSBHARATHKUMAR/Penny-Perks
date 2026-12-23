import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Tilt from '@/components/Tilt';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { POS, LMS } from '@/lib/content';

const NODES = [
  {
    index: 'N-01',
    title: 'Restaurants and cafés',
    desc: POS.rowDesc,
    tags: POS.keywords,
    href: '/solutions/restaurants',
    cta: 'Explore restaurants',
    stat: '5 outlets live',
  },
  {
    index: 'N-02',
    title: 'Schools and colleges',
    desc: LMS.rowDesc,
    tags: LMS.keywords,
    href: '/solutions/education',
    cta: 'Explore education',
    stat: 'Coming 2027',
  },
];

function NodeVisual() {
  return (
    <div className="pointer-events-none relative h-[92px] w-[92px] shrink-0" aria-hidden="true">
      <span className="absolute inset-0 rounded-full border border-white/10" />
      <span className="absolute inset-[14px] rounded-full border border-white/[0.14]" />
      <span className="absolute inset-[28px] rounded-full border border-penny/30" />
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-penny shadow-[0_0_20px_rgba(255,106,26,0.55)]" />
      <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C9C9CE]" />
      <span className="absolute right-[3px] top-[58%] h-1 w-1 rounded-full bg-[#8F8F96]" />
      <span className="absolute bottom-[6px] left-[16px] h-1 w-1 rounded-full bg-[#8F8F96]" />
    </div>
  );
}

export default function IndustrySolutions() {
  return (
    <section data-scene="solutions" className="section-pad relative">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="04">Solutions by industry</SectionLabel>
            <MaskReveal
              as="h2"
              className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
              lines={[<>Built for your floor.</>]}
            />
          </div>
          <p className="hud hud-deco max-w-[30ch] text-[#55555A] sm:text-right">
            The same offline core, shaped for two kinds of counter.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {NODES.map((n, i) => (
            <Reveal key={n.index} delay={i * 0.06}>
              <Tilt max={5} className="h-full">
                <Link
                  href={n.href}
                  className="hover-card glass-card group flex h-full flex-col p-6 sm:p-8"
                  data-cursor-label="View"
                >
                  <span className="hover-overlay" aria-hidden="true" />
                  <div className="hover-content flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="hud text-penny">{n.index}</span>
                        <p className="hud mt-1 text-[#6E6E74] swap swap-dim">{n.stat}</p>
                      </div>
                      <NodeVisual />
                    </div>

                    <h3 className="mt-8 max-w-[16ch] font-display text-[clamp(1.7rem,3.4vw,2.8rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-paper swap">
                      {n.title}
                    </h3>
                    <p className="mt-4 max-w-[46ch] text-[15px] leading-6 text-[#A6A6AC] swap swap-dim">{n.desc}</p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                      <ul className="flex flex-wrap gap-2">
                        {n.tags.map((t) => (
                          <li key={t} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8F96] swap swap-dim">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-2 text-[14px] text-paper swap">
                        {n.cta}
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
