import Marquee from '@/components/Marquee';
import { SUPPORTED_BY, SUPPORT_LINE } from '@/lib/content';

// One row, seamless loop: the track is two identical halves (each half holds
// enough repeats to fill 2560px), so translateX(-50%) lands exactly on the
// start of the second half - no gap, no jump.
const HALF_REPEATS = 4;

function LogoGroup({ half, repeat }) {
  // Only the first copy is exposed to screen readers and the tab order; the
  // repeated copies exist to make the loop seamless.
  const interactive = half === 0 && repeat === 0;
  return (
    <div className="marquee-group flex shrink-0 items-center" aria-hidden={interactive ? undefined : 'true'}>
      {SUPPORTED_BY.map((s) => (
        <a
          key={`${half}-${repeat}-${s.name}`}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={interactive ? undefined : -1}
          aria-label={interactive ? `${s.alt} (opens in a new tab)` : undefined}
          className="brand-logo group flex h-16 shrink-0 items-center px-6 sm:px-8"
          data-brand={s.name}
        >
          <img
            src={s.logo}
            alt={interactive ? s.alt : ''}
            width={140}
            height={32}
            loading="lazy"
            className="h-7 w-auto max-w-[160px] object-contain opacity-55 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:h-8"
          />
        </a>
      ))}
    </div>
  );
}

export default function TrustStrip() {
  return (
    <section data-scene="trust" className="relative border-b border-white/[0.08] py-7">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <p className="hud mb-4 text-[#55555A]">Supported by</p>
        <div className="marquee-fade overflow-hidden">
          <Marquee className="brand items-center">
            {[0, 1].map((half) => (
              <div key={half} className="marquee-half flex shrink-0 items-center">
                {Array.from({ length: HALF_REPEATS }, (_, repeat) => (
                  <LogoGroup key={repeat} half={half} repeat={repeat} />
                ))}
              </div>
            ))}
          </Marquee>
        </div>
        <p className="hud marquee-support mt-4 text-[#55555A]">{SUPPORT_LINE}</p>
      </div>
    </section>
  );
}
