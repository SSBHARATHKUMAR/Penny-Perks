import Link from 'next/link';
import Reveal from '@/components/Reveal';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { POS, LMS } from '@/lib/content';

export default function PlatformStack() {
  return (
    <section data-scene="platform" className="section-pad relative border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1320px]">
        <SectionLabel index="05">Platform stack</SectionLabel>
        <MaskReveal
          as="h2"
          className="mt-5 max-w-[20ch] font-display text-[clamp(2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
          lines={[<>Pick a counter. We&apos;ll meet you there.</>]}
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
          {/* POS */}
          <Reveal>
            <div className="glass-card spot-card flex h-full flex-col p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-penny">PP-01 · POS</span>
                <span className="hud rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#C9C9CE]">{POS.badge}</span>
              </div>
              <h3 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-semibold leading-none tracking-[-0.025em] text-paper">
                {POS.name}
              </h3>
              <p className="mt-4 max-w-[52ch] text-[16px] leading-7 text-[#A6A6AC]">{POS.intro}</p>

              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {POS.features.slice(0, 4).map((f) => (
                  <li key={f.title} className="flex items-start gap-2.5 text-[14px] leading-5 text-[#C9C9CE]">
                    <span className="mt-0.5 text-penny" aria-hidden="true">✓</span>
                    <span>{f.title}</span>
                  </li>
                ))}
              </ul>

              <div className="btn-row mt-8">
                <Link href="/contact" className="btn btn-primary btn-md">
                  Request demo <span className="arrow" aria-hidden="true">→</span>
                </Link>
                <Link href="/products/pos" className="btn btn-secondary btn-md">
                  All features
                </Link>
              </div>

              <p className="hud mt-6 text-[#77777D]">
                1 day setup · Offline-first
              </p>
            </div>
          </Reveal>

          {/* LMS */}
          <Reveal delay={0.06}>
            <div className="glass-card spot-card flex h-full flex-col p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-penny">PP-02 · LMS</span>
                <span className="hud rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#C9C9CE]">{LMS.badge}</span>
              </div>
              <h3 className="mt-6 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-none tracking-[-0.025em] text-paper">
                {LMS.name}
              </h3>
              <p className="mt-4 text-[15px] leading-6 text-[#A6A6AC]">{LMS.intro}</p>

              <ul className="mt-6 space-y-2">
                {LMS.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] leading-5 text-[#C9C9CE]">
                    <span className="mt-0.5 text-penny" aria-hidden="true">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <p className="hud mb-4 text-[#77777D]">{LMS.audience}</p>
                <div className="btn-row">
                  <Link href="/products/lms" className="btn btn-primary btn-md">
                    Join the early access list <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
