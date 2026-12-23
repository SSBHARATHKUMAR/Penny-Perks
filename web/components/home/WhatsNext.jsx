import Reveal from '@/components/Reveal';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { FUTURE } from '@/lib/content';

function LockIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
    </svg>
  );
}

export default function WhatsNext() {
  return (
    <section data-scene="next" className="section-pad relative overflow-hidden border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="08">Roadmap</SectionLabel>
            <MaskReveal
              as="h2"
              className="mt-5 max-w-[16ch] font-display text-[clamp(2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
              lines={[<>What&apos;s next</>]}
            />
          </div>
          <p className="hud hud-deco max-w-[30ch] text-[#55555A] sm:text-right">
            In the workshop. Nothing to buy yet.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {FUTURE.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.05}>
              <div className="glass-card spot-card group flex min-h-[190px] flex-col justify-between p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="hud text-penny">F-0{i + 1}</span>
                  <span className="text-[#6E6E74] transition-colors duration-300 group-hover:text-glow">
                    <LockIcon />
                  </span>
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-none tracking-[-0.025em] text-paper">
                    {item.name}
                  </h3>
                  <p className="hud mt-3 text-[#77777D]">{item.status}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
