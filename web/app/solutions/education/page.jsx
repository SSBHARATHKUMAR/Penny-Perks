import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ImageSlot from '@/components/ImageSlot';

export const metadata = {
  title: 'Schools and colleges · Penny Perks',
  description: 'Penny Perks software for campuses. Starting with library management, then expanding across campus operations.',
  alternates: { canonical: '/solutions/education' },
};

export default function EducationSolution() {
  return (
    <>
      <PageHero
        title={<>Software campuses <span className="text-[#8A8A8A]">actually use.</span></>}
        lead="Starting with library management, then expanding across campus operations."
      >
        <div className="btn-row"><Link href="/products/lms" className="btn btn-primary btn-md">Join the early access list <span className="arrow" aria-hidden="true">→</span></Link></div>
      </PageHero>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <p className="max-w-[52ch] text-[clamp(1.3rem,2.8vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em]">
              psgvg.in, our dyslexia screening platform, is already used by schools in Coimbatore.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 rounded-2xl border border-white/[0.08] bg-[#111113] p-8 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <p className="hud mb-3 text-[#777]">Penny Perks LMS · Coming 2027</p>
            <p className="max-w-[26ch] text-[clamp(1.4rem,3.4vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              A modern library system for schools and colleges.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:max-w-[320px]">
            <ImageSlot slot="education-library" className="aspect-[16/10] w-full" />
            <div className="btn-row"><Link href="/products/lms" className="btn btn-primary btn-md">Join the early access list <span className="arrow" aria-hidden="true">→</span></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
