import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { COMPANY } from '@/lib/content';

export const metadata = {
  title: 'Careers · Penny Perks',
  description: 'Build software that small businesses actually love. Careers at Penny Perks, Tamil Nadu.',
  alternates: { canonical: '/careers' },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        title={<>Build software that small businesses <span className="text-[#8A8A8A]">actually love.</span></>}
        lead="We're a young team that ships fast, talks to customers and owns what it builds."
      />

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <h2 className="hud mb-6 text-[#8A8A8A]">Write to us</h2>
            <a
              className="inline-flex min-h-[48px] items-center text-[clamp(1.3rem,3vw,2rem)] tracking-[-0.02em] text-paper underline decoration-white/25 underline-offset-8 transition-colors hover:decoration-white"
              href={`mailto:${COMPANY.emails.hr}`}
            >
              {COMPANY.emails.hr}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
