'use client';

import { useEffect, useRef, useState } from 'react';
import Lightning from '@/components/Lightning';
import SectionLabel from '@/components/SectionLabel';

const ORDER_ITEMS = ['Masala dosa', 'Filter coffee', 'Ghee roast', 'Water bottle'];

/**
 * Offline moment: when the stage scrolls into view the room dims, a cheap
 * canvas bolt strikes, the "No internet. Billing continues." toast appears,
 * then the cloud sync catches up and the lights come back.
 * One-shot and state-light: no scroll progress, no per-frame React renders.
 */
export default function POSFlowScene() {
  const stageRef = useRef(null);
  const [phase, setPhase] = useState('idle'); // idle | offline | synced
  const [strike, setStrike] = useState({ active: false, seed: 1 });
  const [roomFlash, setRoomFlash] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
    if (reduced) { setPhase('synced'); return; }

    const timers = [];
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setPhase('offline');
      setStrike({ active: true, seed: Math.floor(Math.random() * 1000) + 1 });
      setRoomFlash(true);
      timers.push(setTimeout(() => setRoomFlash(false), 420));
      timers.push(setTimeout(() => setStrike((s) => ({ ...s, active: false })), 1000));
      timers.push(setTimeout(() => setPhase('synced'), 2800));
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  const offline = phase === 'offline';
  const synced = phase === 'synced';

  return (
    <section data-scene="posflow" className="section-pad relative border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="06">Offline moment</SectionLabel>
            <h2 className="mt-5 max-w-[20ch] font-display text-[clamp(2rem,5.2vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
              Billing never stops, even when <span className="serif-accent text-penny">Wi-Fi</span> does.
            </h2>
          </div>
          <p className="hud hud-deco max-w-[28ch] text-[#55555A] sm:text-right">
            PP-01 · one screen, no connection needed
          </p>
        </div>

        <div
          ref={stageRef}
          className="relative mt-10 overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0D0D0F]"
        >
          {/* faint floor grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            aria-hidden="true"
            style={{
              backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          {/* room dim */}
          <div
            className="pointer-events-none absolute inset-0 z-30 bg-[#0A0A0B] transition-opacity duration-500"
            style={{ opacity: roomFlash ? 0.92 : offline ? 0.4 : 0 }}
            aria-hidden="true"
          />

          <Lightning active={strike.active} seed={strike.seed} x1={0.78} y1={-0.02} x2={0.72} y2={0.38} distance={0.7} className="!z-40" />

          <div className="relative z-10 p-4 sm:p-6 lg:p-8">
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="hud text-[#8A8A90]">
                Penny Perks POS <span className="text-[#55555A] hud-deco">/ Counter 01</span>
              </span>
              <span className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={offline ? 'text-penny' : 'text-glow'}>
                  <path d="M2 8.5a15 15 0 0 1 20 0" />
                  <path d="M5.5 12a10 10 0 0 1 13 0" />
                  <path d="M9 15.5a5 5 0 0 1 6 0" />
                  <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
                  {offline && <path d="M3 3l18 18" stroke="#FF6A1A" strokeWidth="1.6" />}
                </svg>
                <span className={`hud tabular-nums ${offline ? 'text-penny' : 'text-[#C9C9CE]'}`}>
                  {offline ? '0%' : '100%'}
                </span>
              </span>
            </div>

            <div className="mb-4 flex min-h-[34px] items-center" aria-live="polite">
              <div
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 transition-all duration-500 ${
                  offline
                    ? 'border-penny/40 bg-penny/10 opacity-100'
                    : synced
                      ? 'border-glow/30 bg-glow/[0.06] opacity-100'
                      : 'border-transparent opacity-0'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${offline ? 'bg-penny' : 'bg-glow'}`} aria-hidden="true" />
                <span className="text-[14px] text-paper">
                  {offline ? 'No internet. Billing continues.' : synced ? 'Back online. Everything synced.' : ' '}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1fr_0.9fr_1.1fr]">
              {/* Waiter app */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="hud text-[#8A8A90]">Waiter app</span>
                  <span className="hud rounded border border-white/10 px-2 py-1 text-[11px] text-[#77777D]">Table 4</span>
                </div>
                <div className="space-y-2.5">
                  {ORDER_ITEMS.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <span className="flex h-5 w-5 items-center justify-center rounded-[4px] border border-penny/50 bg-penny/10 font-mono text-[11px] text-penny">✓</span>
                      <span className="text-[14px] text-[#D8D8DC]">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                  <span className="text-[14px] text-[#77777D]">Order sent</span>
                  <span className="hud rounded border border-penny/40 px-2 py-1 text-[11px] text-penny">KOT queued</span>
                </div>
              </div>

              {/* KOT */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="hud text-[#8A8A90]">Kitchen · KOT</span>
                  <span className={`h-1.5 w-1.5 rounded-full ${offline ? 'bg-penny' : 'bg-glow'}`} aria-hidden="true" />
                </div>
                <div className="min-h-[132px] rounded-lg border border-white/[0.08] bg-[#0A0A0B] p-3 font-mono text-[12px] leading-5 text-[#CFCFD4]">
                  <p className="text-[#55555A]">----------------</p>
                  <p className="text-[#F4F3F0]">KOT #184 TABLE 4</p>
                  <p className="text-[#55555A]">----------------</p>
                  {ORDER_ITEMS.map((item) => <p key={item}>{item}</p>)}
                  <p className="text-[#55555A]">----------------</p>
                  <p className={offline ? 'text-penny' : 'text-glow'}>{offline ? 'PRINTING LOCALLY' : 'PRINTED'}</p>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${offline ? 'bg-penny' : 'bg-glow'}`} />
                  <span className="text-[14px] text-[#77777D]">Order doesn&apos;t get lost</span>
                </div>
              </div>

              {/* Bill */}
              <div className={`rounded-2xl border bg-[#111113] p-5 transition-colors duration-500 ${offline ? 'border-penny/35' : 'border-white/[0.08]'}`}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="hud text-[#8A8A90]">Bill</span>
                  <img src="/images/logo-pp.png" alt="" className={`h-5 w-auto invert ${offline ? 'flicker' : 'opacity-80'}`} width={60} height={20} />
                </div>
                <div className="space-y-1.5 text-[14px]">
                  <div className="flex justify-between text-[#A6A6AC]"><span>Subtotal</span><span className="tabular-nums">INR 420.00</span></div>
                  <div className="flex justify-between text-[#A6A6AC]"><span>CGST</span><span className="tabular-nums">INR 10.50</span></div>
                  <div className="flex justify-between text-[#A6A6AC]"><span>SGST</span><span className="tabular-nums">INR 10.50</span></div>
                  <div className="my-2 h-px bg-white/10" />
                  <div className="flex justify-between text-[14px] font-medium text-[#F4F3F0]"><span>Total</span><span className="tabular-nums">INR 441.00</span></div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[14px] text-[#77777D]">GST-ready</span>
                  <span className="hud rounded border border-penny/40 px-2 py-1 text-[11px] text-penny">Bill closed</span>
                </div>
                <div className="mt-4 border-t border-white/[0.08] pt-3">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="text-[#77777D]">Cloud sync</span>
                    <span className={synced ? 'text-glow' : offline ? 'text-penny' : 'text-[#77777D]'}>
                      {synced ? 'Synced ✓' : offline ? 'Waiting…' : 'Ready'}
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full bg-penny transition-all duration-700" style={{ width: synced ? '100%' : offline ? '18%' : '60%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-display text-[clamp(2.2rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.03em] text-paper">100%</p>
              <p className="hud hud-deco text-[#8A8A90]">offline-capable billing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
