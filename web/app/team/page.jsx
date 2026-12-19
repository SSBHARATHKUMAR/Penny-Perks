import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';

export const metadata = {
  title: 'Team · Penny Perks',
  description: 'A team of 9 engineers in Tamil Nadu who build, ship and support everything Penny Perks sells.',
  alternates: { canonical: '/team' },
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Team"
        lead="A team of 9 engineers who build, ship and support everything we sell."
      />

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {[0, 1, 2, 3].map((i) => (
              <Reveal key={i} delay={i * 0.03}>
                <div className="group overflow-hidden border border-white/10 bg-[#080808]">
                  <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#111]">
                    <svg viewBox="0 0 80 100" className="h-2/3 w-auto text-white/[0.10] transition-colors duration-500 group-hover:text-[#9FC4FF]/25" aria-hidden="true">
                      <circle cx="40" cy="34" r="16" fill="currentColor" />
                      <path d="M10 98c0-18 13-30 30-30s30 12 30 30" fill="currentColor" />
                    </svg>
                    <div className="absolute bottom-3 left-3"><Placeholder>[Photo]</Placeholder></div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 p-4">
                    <Placeholder>[Name]</Placeholder>
                    <Placeholder>[Role]</Placeholder>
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
