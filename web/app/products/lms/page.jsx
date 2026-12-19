import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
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
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[1fr_1fr]">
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

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto grid max-w-[1600px] items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="hud text-[#8A8A8A]">Pricing</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="max-w-[560px] border border-white/15 bg-[#0A0A0A] p-8 sm:p-10">
              <p className="hud mb-6 text-[#777]">Penny Perks LMS</p>
              <p className="display text-[clamp(1.7rem,4vw,3.2rem)] text-paper">{LMS.badge}</p>
              <div className="mt-4"><Placeholder>{LMS.price}</Placeholder></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <h2 className="hud mb-6 text-[#8A8A8A]">Early access</h2>
              <div className="mt-2"><Placeholder>[Add: library photo]</Placeholder></div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="border border-white/10 bg-[#080808] p-6 sm:p-8">
              <LmsEarlyAccessForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
