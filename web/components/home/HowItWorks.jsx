'use client';

import { useEffect, useRef } from 'react';
import SectionLabel from '@/components/SectionLabel';
import { POS } from '@/lib/content';

export default function HowItWorks() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const line = track.querySelector('[data-step-line]');
    const steps = Array.from(track.querySelectorAll('[data-step]'));
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }

    const apply = (p) => {
      if (line) line.style.setProperty('--step-p', p.toFixed(3));
      steps.forEach((el, i) => {
        const on = p >= (i + 0.35) / steps.length;
        el.classList.toggle('is-on', on);
      });
    };

    if (reduced) { apply(1); return; }

    let ticking = false;
    const update = () => {
      ticking = false;
      const r = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.82;
      const span = Math.max(1, r.height * 0.9);
      const p = Math.min(1, Math.max(0, (start - r.top) / span));
      apply(p);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section data-scene="howitworks" data-nav-light="true" className="inverted section-pad relative border-y border-black/10">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel index="03" tone="light">Process</SectionLabel>
          <h2 className="mt-5 max-w-[10ch] font-display text-[clamp(2.2rem,5.2vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#101012]">
            How it works
          </h2>
          <p className="mt-6 max-w-[36ch] text-[16px] leading-7 text-[#55555A]">
            From install to live billing in a day.
          </p>
          <p className="mt-3 flex items-center gap-2 text-[14px] text-[#8A8A8F]">
            1 day setup.
          </p>
        </div>

        <div ref={trackRef} className="relative pl-10 sm:pl-12">
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-black/10 sm:left-[9px]" aria-hidden="true" />
          <span
            data-step-line
            className="step-line absolute bottom-2 left-[7px] top-2 w-px bg-[#FF6A1A] sm:left-[9px]"
            aria-hidden="true"
          />

          {POS.steps.map((s, i) => (
            <div key={s.title} data-step className="group relative pb-12 last:pb-0">
              <span className="absolute -left-10 top-0 grid h-4 w-4 place-items-center rounded-full border border-black/25 bg-[#F6F5F2] sm:-left-12" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-black/25 transition-colors duration-300 group-[.is-on]:bg-[#FF6A1A]" />
              </span>
              <p className="hud text-[#8A8A8F]">Step 0{i + 1}</p>
              <h3 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.025em] text-[#101012]">
                {s.title.replace(/^\d+\.\s*/, '')}
              </h3>
              {s.text ? <p className="mt-2 text-[15px] leading-6 text-[#55555A]">{s.text}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
