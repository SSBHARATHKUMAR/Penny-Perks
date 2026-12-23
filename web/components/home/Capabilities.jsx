import Reveal from '@/components/Reveal';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { WHY } from '@/lib/content';

const CHIPS = [
  ['Offline-first', 'Local PC', 'Auto-sync'],
  ['GST-ready', 'Swiggy & Zomato', 'Tamil support'],
  ['Local engineers', 'Setup with you', 'Answers the phone'],
];

function Icon({ i }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true };
  if (i === 0) return <svg {...common}><path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" /><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" /></svg>;
  if (i === 1) return <svg {...common}><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  if (i === 2) return <svg {...common}><path d="M4 7h16M4 12h10M4 17h7" /><circle cx="19" cy="16" r="3" /></svg>;
  return <svg {...common}><path d="M4 13a8 8 0 0 1 16 0" /><rect x="2.5" y="13" width="4" height="6" rx="1.6" /><rect x="17.5" y="13" width="4" height="6" rx="1.6" /><path d="M12 21h4a2 2 0 0 0 2-2" /></svg>;
}

export default function Capabilities() {
  return (
    <section data-scene="capabilities" className="section-pad relative">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="01">Capabilities</SectionLabel>
            <MaskReveal
              as="h2"
              className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
              lines={[<>Why Penny Perks</>]}
            />
          </div>
          <p className="hud hud-deco max-w-[30ch] text-[#55555A] sm:text-right">
            Three things every penny of the stack is built around.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12 md:auto-rows-[minmax(150px,auto)]">
          {WHY.map((w, i) => (
            <Reveal
              key={w.title}
              delay={i * 0.04}
              className={
                i === 0
                  ? 'md:col-span-5 md:row-span-2'
                  : 'md:col-span-7'
              }
            >
              <div className="glass-card spot-card flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="hud text-penny">0{i + 1}</span>
                  <span className="text-[#6E6E74]"><Icon i={i} /></span>
                </div>

                <h3 className="mt-7 text-[clamp(1.25rem,2.1vw,1.85rem)] font-medium leading-tight tracking-[-0.02em] text-paper">
                  {w.title}
                </h3>
                <p className="mt-2.5 max-w-[42ch] text-[15px] leading-6 text-[#A6A6AC]">{w.text}</p>

                {i === 0 ? (
                  <div className="mt-auto pt-8">
                    <div className="rounded-xl border border-white/10 bg-black/35 p-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-penny" aria-hidden="true" />
                        <span className="hud text-[11px] text-[#C9C9CE]">No internet</span>
                        <span className="hud ml-auto text-[11px] text-penny">Billing continues</span>
                      </div>
                      <div className="mt-3 h-px bg-white/10" />
                      <div className="mt-3 flex items-end justify-between gap-3">
                        <span className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-paper">100%</span>
                        <span className="hud text-[11px] text-[#77777D]">offline-capable</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {CHIPS[i].map((c) => (
                      <li key={c} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F8F96]">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
