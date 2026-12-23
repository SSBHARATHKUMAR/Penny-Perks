import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Solutions',
  description: 'Penny Perks solutions for restaurants and education.',
  alternates: { canonical: '/solutions' },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero title="Solutions" />
      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-2">
          <Reveal>
            <Link href="/solutions/restaurants" className="group block rounded-2xl border border-white/[0.08] bg-[#111113] p-8 transition-colors hover:border-white/25 sm:p-10">
              <h2 className="display text-[clamp(1.9rem,4vw,3.5rem)]">Restaurants</h2>
              <p className="mt-4 text-[16px] leading-7 text-[#AFAFAF]">Offline-first POS for counters that can&apos;t stop.</p>
              <span className="mt-8 inline-flex items-center gap-3 text-[14px]">Explore <span className="inline-block transition-transform group-hover:translate-x-2" aria-hidden="true">→</span></span>
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <Link href="/solutions/education" className="group block rounded-2xl border border-white/[0.08] bg-[#111113] p-8 transition-colors hover:border-white/25 sm:p-10">
              <h2 className="display text-[clamp(1.9rem,4vw,3.5rem)]">Education</h2>
              <p className="mt-4 text-[16px] leading-7 text-[#AFAFAF]">A modern library system for schools and colleges.</p>
              <span className="mt-8 inline-flex items-center gap-3 text-[14px]">Explore <span className="inline-block transition-transform group-hover:translate-x-2" aria-hidden="true">→</span></span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
