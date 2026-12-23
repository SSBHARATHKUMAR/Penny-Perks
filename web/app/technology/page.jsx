import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

export const metadata = { title: 'Technology', description: 'How Penny Perks builds reliable, offline-first software for India.', alternates: { canonical: '/technology' } };

export default function TechnologyPage() {
  return (
    <>
      <PageHero title="Technology" />
      <section className="section-pad bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <div className="max-w-[900px] rounded-2xl border border-white/[0.08] bg-[#111113] p-8 sm:p-10">
              <p className="hud mb-4 text-[14px] text-[#777]">Our stack</p>
              <p className="max-w-[62ch] text-[17px] leading-8 text-[#AFAFAF]">
                Penny Perks builds offline-first web software: Next.js and React on the front end, Tailwind for the interface, GSAP and Lenis for motion, and Canvas 2D plus Web Audio for effects that run without heavy 3D. Billing keeps working on the outlet&apos;s own PC and syncs when the connection returns.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
