import Link from 'next/link';
import MaskReveal from '@/components/MaskReveal';
import { HERO } from '@/lib/content';

export default function HomeHero() {
  return (
    <section data-scene="hero" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:pt-44">
      <div className="mx-auto max-w-[1320px]">
        <div className="hero-in flex flex-wrap items-center gap-3">
          <span className="hud rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[#C9C9CE]">
            {HERO.chip}
          </span>
          <span className="hud hud-deco text-[#55555A]">PP-00 / Tamil Nadu</span>
        </div>

        <MaskReveal
          as="h1"
          className="mt-8 max-w-[15ch] font-display text-[clamp(2.6rem,9vw,8rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-paper"
          lines={[
            <>Run your business.</>,
            <>Not your <span className="serif-accent text-penny">billing.</span></>,
          ]}
        />

        <div className="hero-in mt-9 flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between" style={{ animationDelay: '0.35s' }}>
          <div>
            <p className="max-w-[54ch] text-[16px] leading-7 text-[#A6A6AC] sm:text-[18px] sm:leading-8">
              {HERO.sub}
            </p>
            <div className="btn-row mt-8">
              <Link href={HERO.primaryCta.href} className="btn btn-primary btn-md">
                {HERO.primaryCta.label} <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href={HERO.secondaryCta.href} className="btn btn-secondary btn-md">
                {HERO.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="hud hud-deco hidden shrink-0 text-right leading-6 text-[#55555A] md:block">
            <p className="text-[#8A8A90]">Tamil Nadu · India</p>
            <p>Offline-first · GST-ready</p>
            <p className="mt-3 text-penny">Scroll ↓</p>
          </div>
        </div>
      </div>
    </section>
  );
}
