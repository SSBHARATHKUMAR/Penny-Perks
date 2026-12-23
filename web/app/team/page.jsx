import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ImageSlot from '@/components/ImageSlot';

export const metadata = {
  title: 'Team · Penny Perks',
  description: 'A team of 9 engineers in Tamil Nadu who build, ship and support everything Penny Perks sells.',
  alternates: { canonical: '/team' },
};

const FOUNDERS = [
  { name: 'Bhavesh B N', role: 'CEO', slot: 'team-bhavesh' },
  { name: 'Naveen V', role: 'Founder', slot: 'team-naveen' },
];

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Team"
        lead="A team of 9 engineers who build, ship and support everything we sell."
      />

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FOUNDERS.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.03}>
                <div className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113]">
                  <ImageSlot slot={f.slot} rounded="rounded-none" className="aspect-[4/5]" />
                  <div className="flex flex-wrap items-center gap-3 p-5">
                    <p className="text-[20px] font-medium tracking-[-0.02em] text-paper">{f.name}</p>
                    <span className="hud rounded-full border border-white/10 px-3 py-1 text-[11px] text-[#C9C9CE]">{f.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
