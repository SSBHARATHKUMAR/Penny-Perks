import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ImageSlot from '@/components/ImageSlot';
import LmsEarlyAccessForm from '@/components/LmsEarlyAccessForm';
import { LMS, META } from '@/lib/content';

export const metadata = {
  title: { absolute: META.lms.title },
  description: META.lms.description,
  alternates: { canonical: '/products/lms' },
};

export default function LMSPage() {
  return (
    <>
      <PageHero title="Penny Perks LMS" lead={LMS.tagline}>
        <span className="hud rounded-full border border-white/15 px-4 py-2 text-[#D8D8D8]">{LMS.kicker}</span>
      </PageHero>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div>
              <p className="mb-8 max-w-[54ch] text-[17px] leading-8 text-[#AFAFAF]">{LMS.intro}</p>
              <h2 className="hud text-[#8A8A8A]">Features</h2>
              <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-[#AFAFAF]">{LMS.audience}</p>
            </div>
          </Reveal>
          <div className="border-t border-white/10">
            {LMS.features.map((f, i) => (
              <Reveal key={f} delay={i * 0.03}>
                <div className="flex items-start gap-5 border-b border-white/10 py-5">
                  <span className="hud pt-1 text-[#666]">0{i + 1}</span>
                  <p className="text-[18px] tracking-[-0.01em] text-[#E0E0E0]">{f}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <h2 className="hud mb-6 text-[#8A8A8A]">Early access</h2>
              <div className="mt-2"><ImageSlot slot="lms-page" className="aspect-[16/11] w-full" /></div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-8">
              <LmsEarlyAccessForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
