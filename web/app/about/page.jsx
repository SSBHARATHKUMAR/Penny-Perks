import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { VALUES, META } from '@/lib/content';

export const metadata = {
  title: { absolute: META.about.title },
  description: META.about.description,
  alternates: { canonical: '/about' },
};

const STORY_1 = 'The small restaurants, schools and institutions around us were running on paper, spreadsheets, or software built for someone else. So a team of engineers in Tamil Nadu started building the tools they needed. Our first POS went live in a restaurant in Tamil Nadu.';
const STORY_2 = " Today it runs in 5 outlets. We've also built a dyslexia screening platform used by schools in Coimbatore, and display boards for the DRAT and DRT tribunals in Chennai. Now we're building Penny Perks LMS for schools and colleges.";

export default function AboutPage() {
  return (
    <>
      <PageHero title="About" />

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <h2 className="display max-w-[20ch] text-[clamp(1.9rem,4.6vw,4.2rem)]">
              Built by engineers who got tired of software built for someone else.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 max-w-[70ch] text-[16px] leading-8 text-[#B8B8B8] sm:text-[17px]">
              {STORY_1}
              {STORY_2}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-white/[0.08] bg-[#111113] p-8 sm:p-10">
              <h2 className="hud mb-5 text-[#777]">Mission</h2>
              <p className="max-w-[620px] text-[24px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[30px]">
                To give every small business and institution in India software that is simple, affordable and built for how they actually work.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="h-full rounded-2xl border border-white/[0.08] bg-[#111113] p-8 sm:p-10">
              <h2 className="hud mb-5 text-[#777]">Vision</h2>
              <p className="max-w-[620px] text-[24px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[30px]">
                To become India&apos;s most trusted AI-native software company for the businesses and campuses that big software forgot.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="hud mb-10 text-[#8A8A8A]">Values</h2>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.03}>
                <div className="h-full min-h-[180px] bg-black p-6 sm:p-7">
                  <p className="hud mb-5 text-[#666]">0{i + 1}</p>
                  <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em]">{v.title}</h3>
                  <p className="mt-4 text-[16px] leading-7 text-[#AFAFAF]">— {v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
