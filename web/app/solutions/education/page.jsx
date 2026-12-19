import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';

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
        <Link href="/products/lms" className="pill pill-solid">Join the early access list <span className="arrow" aria-hidden="true">→</span></Link>
      </PageHero>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <p className="max-w-[52ch] text-[clamp(1.3rem,2.8vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em]">
              psgvg.in, our dyslexia screening platform, is already used by schools in Coimbatore.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 border border-white/10 bg-[#0A0A0A] p-8 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <p className="hud mb-3 text-[#777]">Penny Perks LMS · Coming 2027</p>
            <p className="max-w-[26ch] text-[clamp(1.4rem,3.4vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              A modern library system for schools and colleges.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Placeholder>[Add: library photo]</Placeholder>
            <Link href="/products/lms" className="pill pill-solid">Join the early access list <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
