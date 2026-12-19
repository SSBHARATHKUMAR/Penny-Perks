import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';

export const metadata = {
  title: 'Restaurants and cafés · Penny Perks',
  description: 'Penny Perks POS for restaurants: waiter ordering, KOT printing, Swiggy and Zomato in one screen, offline billing and GST reports.',
  alternates: { canonical: '/solutions/restaurants' },
};

const PAIRS = [
  { pain: 'Long queues', fix: 'waiters take orders on their phones.' },
  { pain: 'Lost kitchen tickets', fix: 'KOTs print to the kitchen automatically.' },
  { pain: 'Juggling apps', fix: 'Swiggy and Zomato orders land in one screen.' },
  { pain: 'Wi-Fi outages', fix: 'billing keeps running offline.' },
];

export default function RestaurantsSolution() {
  return (
    <>
      <PageHero
        title={<>Every order in one place. <span className="text-[#8A8A8A]">Even when the internet isn&apos;t.</span></>}
        lead="Fast, offline-first billing for restaurants."
      >
        <Link href="/contact" className="pill pill-solid">Book a free demo <span className="arrow" aria-hidden="true">→</span></Link>
      </PageHero>

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1600px] border-t border-white/10">
          {PAIRS.map((p, i) => (
            <Reveal key={p.pain} delay={i * 0.04}>
              <div className="grid grid-cols-1 items-baseline gap-2 border-b border-white/10 py-6 sm:grid-cols-[0.9fr_1.1fr] sm:gap-10">
                <p className="text-[clamp(1.2rem,2.6vw,1.8rem)] font-medium tracking-[-0.02em] text-[#8A8A8A]">{p.pain}</p>
                <p className="text-[clamp(1.1rem,2.2vw,1.5rem)] tracking-[-0.01em] text-paper">
                  <span className="mr-3 text-[#9FC4FF]" aria-hidden="true">→</span>{p.fix}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 border border-white/10 bg-[#0A0A0A] p-8 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <p className="hud mb-3 text-[#777]">Live in 5 outlets</p>
            <p className="max-w-[26ch] text-[clamp(1.4rem,3.4vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.02em]">
              Billing never stops, even when Wi-Fi does.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Placeholder>[Add: restaurant photo]</Placeholder>
            <Link href="/contact" className="pill pill-solid">Book a free demo <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
