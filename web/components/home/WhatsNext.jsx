'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from '@/components/Reveal';
import { FUTURE, STATS, COMPANY } from '@/lib/content';

function CountStat({ value, suffix, label, confirm, active }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setN(value); return; }
    let raf;
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      setN(Math.round(e * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value]);
  return (
    <div className="py-6 sm:py-8">
      <p className="display text-[clamp(2.4rem,5vw,4.5rem)] text-paper tabular-nums">
        {n}{suffix}
      </p>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-[#A8A8A8]">
        <span>{label}</span>
        {confirm && <span className="placeholder-chip !px-2 !py-0.5 !text-[14px] ">[confirm]</span>}
      </p>
    </div>
  );
}

function LockIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" />
    </svg>
  );
}

export default function WhatsNext() {
  const statsRef = useRef(null);
  const [statsActive, setStatsActive] = useState(false);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStatsActive(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent('Early access — Penny Perks');
    const body = encodeURIComponent(`Please let me know when the next Penny Perks products are ready.\n\nEmail: ${email}`);
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
    setDone(true);
  };

  return (
    <section data-scene="next" className="overflow-hidden border-t border-white/10 bg-black text-paper section-pad">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <h2 data-velocity className="display max-w-[700px] text-[clamp(1.9rem,5.5vw,5rem)]">
                What&apos;s next at Penny Perks
              </h2>
              <p className="mt-6 max-w-[480px] text-[17px] leading-7 text-[#AFAFAF]">
                We&apos;re building more. Be the first to know.
              </p>

              <form onSubmit={onSubmit} className="mt-10 flex max-w-[520px] flex-col gap-3 sm:flex-row">
                <label className="sr-only" htmlFor="early-email">Your email</label>
                <input
                  id="early-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@business.com"
                  className="field flex-1"
                  autoComplete="email"
                  inputMode="email"
                />
                <button type="submit" className="pill pill-solid justify-center">
                  Get early access <span className="arrow" aria-hidden="true">→</span>
                </button>
              </form>
              {done && <p className="mt-3 text-[14px] text-[#9FC4FF]">Opening your email app to join the early access list.</p>}
            </div>
          </Reveal>

          <div className="grid gap-4">
            {FUTURE.map((item) => (
              <Reveal key={item.name}>
                <div className="group relative flex min-h-[150px] flex-col justify-between overflow-hidden border border-white/10 bg-[#080808] p-6 transition-colors hover:border-white/20 sm:p-7">
                  <div className="absolute right-0 top-0 p-5 text-[#777] transition-transform duration-300 group-hover:[transform:rotate(-8deg)_translateY(-2px)] group-hover:text-[#B8B8B8]">
                    <LockIcon />
                  </div>
                  <h3 className="max-w-[85%] text-[clamp(1.4rem,3vw,2.2rem)] font-medium leading-tight tracking-[-0.03em] text-paper">
                    {item.name}
                  </h3>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="hud text-[14px] text-[#A8A8A8] ">{item.status}</span>
                    <div className="flex gap-2" aria-hidden="true">
                      <span className="h-2 w-12 rounded-sm bg-[#1a1a1a]" />
                      <span className="h-2 w-7 rounded-sm bg-[#1a1a1a]" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div ref={statsRef} className="mt-16 grid grid-cols-2 gap-x-8 border-b border-t border-white/10 sm:mt-20 lg:grid-cols-4">
          {STATS.map((s) => (
            <CountStat key={s.label} value={s.value} suffix={s.suffix} label={s.label} confirm={s.confirm} active={statsActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
