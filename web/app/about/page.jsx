import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
import { VALUES, MILESTONES, META } from '@/lib/content';

export const metadata = {
  title: { absolute: META.about.title },
  description: META.about.description,
  alternates: { canonical: '/about' },
};

const STORY_1 = "The small restaurants, schools and institutions around us were running on paper, spreadsheets, or software built for someone else. So a team of engineers in Tamil Nadu started building the tools they needed. Our first POS went live in a restaurant in ";
const STORY_2 = ". Today it runs in 5 outlets. We've also built a dyslexia screening platform used by schools in Coimbatore, and display boards for the DRAT and DRT tribunals in Chennai. Now we're building Penny Perks LMS for schools and colleges.";

export default function AboutPage() {
  return (
    <>
      <PageHero title="About" />

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <h2 className="display max-w-[20ch] text-[clamp(1.9rem,4.6vw,4.2rem)]">
              Built by engineers who got tired of software built for someone else.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-8 max-w-[70ch] text-[16px] leading-8 text-[#B8B8B8] sm:text-[17px]">
              {STORY_1}
              <Placeholder>[year]</Placeholder>
              {STORY_2}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="h-full border border-white/10 bg-[#080808] p-8 sm:p-10">
              <h2 className="hud mb-5 text-[#777]">Mission</h2>
              <p className="max-w-[620px] text-[24px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[30px]">
                To give every small business and institution in India software that is simple, affordable and built for how they actually work.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="h-full border border-white/10 bg-[#080808] p-8 sm:p-10">
              <h2 className="hud mb-5 text-[#777]">Vision</h2>
              <p className="max-w-[620px] text-[24px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[30px]">
                To become India&apos;s most trusted AI-native software company for the businesses and campuses that big software forgot.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1600px]">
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

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="hud text-[#8A8A8A]">Milestones</h2>
          </Reveal>
          <div className="border-t border-white/10">
            {MILESTONES.map((m, i) => (
              <Reveal key={i} delay={i * 0.02}>
                <div className="grid grid-cols-[130px_1fr] items-start gap-4 border-b border-white/10 py-5 sm:grid-cols-[170px_1fr]">
                  <span className={`pt-1 ${m.when.startsWith('[') ? 'text-[#888]' : 'text-[#B8B8B8]'}`}>
                    {m.when.startsWith('[') ? <Placeholder>{m.when}</Placeholder> : <span className="hud">{m.when}</span>}
                  </span>
                  <p className="text-[16px] leading-7 text-[#D0D0D0]">{m.what}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
