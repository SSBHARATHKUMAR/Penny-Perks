import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
import { COMPANY } from '@/lib/content';

export const metadata = {
  title: 'Careers · Penny Perks',
  description: 'Build software that small businesses actually love. Careers at Penny Perks, Tamil Nadu.',
  alternates: { canonical: '/careers' },
};

const WHY_JOIN = ['Real users from day one', 'Ownership of whole features', 'Mentorship', 'Flexible hours around college'];
const PROCESS = ['Apply', 'Short call', 'Small take-home task', 'Meet the team'];

export default function CareersPage() {
  return (
    <>
      <PageHero
        title={<>Build software that small businesses <span className="text-[#8A8A8A]">actually love.</span></>}
        lead="We're a young team that ships fast, talks to customers and owns what it builds."
      />

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="hud mb-6 text-[#8A8A8A]">Why join</h2>
              <ul className="space-y-0 border-t border-white/10">
                {WHY_JOIN.map((w) => (
                  <li key={w} className="border-b border-white/10 py-4 text-[17px] text-[#D0D0D0]">{w}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div>
              <h2 className="hud mb-6 text-[#8A8A8A]">Process</h2>
              <ol className="flex flex-wrap items-center gap-3 text-[16px] text-[#D0D0D0]">
                {PROCESS.map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="rounded-full border border-white/15 px-4 py-2">{step}</span>
                    {i < PROCESS.length - 1 && <span className="text-[#9FC4FF]" aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6">
          <h2 className="hud text-[#8A8A8A]">Roles</h2>
          <div><Placeholder>[Add: open roles]</Placeholder></div>
          <p className="text-[16px] text-[#AFAFAF]">
            No role fits? Write to{' '}
            <a className="inline-flex min-h-[44px] items-center text-paper underline underline-offset-4" href={`mailto:${COMPANY.emails.careers}`}>
              {COMPANY.emails.careers}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
