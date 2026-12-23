import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import DemoForm from '@/components/DemoForm';
import ImageSlot from '@/components/ImageSlot';
import { POS, META } from '@/lib/content';

export const metadata = {
  title: { absolute: META.pos.title },
  description: META.pos.description,
  alternates: { canonical: '/products/pos' },
};

export default function POSPage() {
  return (
    <>
      <PageHero title="Penny Perks POS" lead={POS.tagline}>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <span className="hud rounded-full border border-white/15 px-4 py-2 text-[#D8D8D8]">{POS.badge}</span>
        <div className="btn-row">
          <Link href="#demo" className="btn btn-primary btn-md">Book a free demo <span className="arrow" aria-hidden="true">→</span></Link>
        </div>
        </div>
      </PageHero>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <p className="mb-10 max-w-[62ch] text-[17px] leading-8 text-[#AFAFAF]">{POS.intro}</p>
          <h2 className="hud mb-10 text-[#8A8A8A]">Features</h2>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {POS.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.03}>
                <div className="h-full min-h-[180px] bg-black p-7 sm:p-8">
                  <p className="hud mb-5 text-[#666]">0{i + 1}</p>
                  <h3 className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-paper sm:text-[24px]">{f.title}</h3>
                  {f.text ? <p className="mt-3 text-[16px] leading-7 text-[#AFAFAF]">{f.text}</p> : null}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[16px] text-[#FFB27A]">{POS.comingSoon}</p>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="hud text-[#8A8A8A]">How it works</h2>
            <p className="text-[15px] text-[#AFAFAF]">{POS.setupLine}</p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {POS.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="border-t border-white/15 pt-6">
                  <p className="hud mb-4 text-[#666]">0{i + 1}</p>
                  <h3 className="text-[26px] font-medium tracking-[-0.02em]">{s.title}</h3>
                  {s.text ? <p className="mt-3 text-[16px] leading-7 text-[#AFAFAF]">{s.text}</p> : null}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="btn-row mt-10">
            <Link href="#demo" className="btn btn-primary btn-md">Book a free demo <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="hud text-[#8A8A8A]">FAQ</h2>
          </Reveal>
          <div className="divide-y divide-white/10 border-t border-white/10 lg:border-t-0">
            {POS.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.02}>
                <details className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[17px] font-medium tracking-[-0.01em] text-paper sm:text-[18px]">
                    <span>{f.q}</span>
                    <span className="mt-0.5 text-xl leading-none text-[#777] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-4 max-w-[700px] pr-8 text-[16px] leading-7 text-[#AFAFAF]">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="demo" className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <h2 className="hud mb-6 text-[#8A8A8A]">Book a demo</h2>
              <p className="display max-w-[14ch] text-[clamp(1.9rem,4.5vw,4rem)]">See it in your restaurant.</p>
              <div className="mt-8">
                <ImageSlot slot="pos-page" className="aspect-[16/11] w-full" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-8">
              <DemoForm source="POS page" compact kind="demo" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
