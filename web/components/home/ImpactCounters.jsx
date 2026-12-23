import CountUp from '@/components/CountUp';
import { STATS } from '@/lib/content';

export default function ImpactCounters() {
  return (
    <section data-scene="counters" className="relative border-y border-white/[0.08] bg-[#0A0A0B]/40 backdrop-blur-sm">
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`relative px-4 py-8 sm:px-8 sm:py-10 ${i > 0 ? 'border-l border-white/[0.08]' : ''} ${i > 1 ? 'max-lg:border-t' : ''} ${i === 2 ? 'max-lg:border-l-0 lg:border-l' : ''}`}
          >
            <p className="display text-[clamp(2.3rem,5vw,4.2rem)] leading-none text-paper">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-[14px] leading-5 text-[#8A8A90]">
              <span>{s.label}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
