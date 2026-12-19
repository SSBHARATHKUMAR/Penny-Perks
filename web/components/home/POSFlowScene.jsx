'use client';

import { useEffect, useRef, useState } from 'react';
import Lightning from '@/components/Lightning';

const ORDER_ITEMS = ['Masala dosa', 'Filter coffee', 'Ghee roast', 'Water bottle'];

export default function POSFlowScene() {
  const wrapRef = useRef(null);
  const [p, setP] = useState(0);
  const [roomDark, setRoomDark] = useState(false);
  const prevOffline = useRef(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx;
    let disposed = false;
    const init = async () => {
      const gsapMod = await import('gsap');
      const stMod = await import('gsap/ScrollTrigger');
      if (disposed) return;
      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      gsap.registerPlugin(ScrollTrigger);
      if (reduced) { setP(1); return; }
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: wrap,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => setP(self.progress),
        });
      }, wrap);
    };
    init();
    return () => { disposed = true; if (ctx) ctx.revert(); };
  }, []);

  const stage = p < 0.22 ? 'order' : p < 0.42 ? 'kot' : p < 0.6 ? 'bill' : p < 0.86 ? 'offline' : 'sync';
  const signal = p < 0.6 ? 100 : p < 0.72 ? Math.round(100 * (1 - (p - 0.6) / 0.12)) : p < 0.86 ? 0 : Math.round(100 * ((p - 0.86) / 0.14));
  const offline = p >= 0.62 && p < 0.9;
  const dim = offline ? 0.5 : 0;
  const showToast = p >= 0.66 && p < 0.88;
  const showSynced = p >= 0.9;
  const kotVisible = p > 0.24;
  const billVisible = p > 0.44;
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stepText = p < 0.25
    ? "A waiter taps an order. The kitchen's KOT prints."
    : p < 0.5
      ? 'Swiggy and Zomato orders arrive in the same list.'
      : p < 0.62
        ? 'The Wi-Fi drops. Nothing else does.'
        : 'Billing never stops, even when Wi-Fi does.';

  // 400ms room-dark flash when the strike lands
  useEffect(() => {
    if (offline && !prevOffline.current) {
      setRoomDark(true);
      const t = setTimeout(() => setRoomDark(false), 400);
      prevOffline.current = true;
      return () => clearTimeout(t);
    }
    if (!offline) prevOffline.current = false;
  }, [offline]);

  return (
    <section data-scene="posflow" ref={wrapRef} className="relative h-[220vh] bg-black md:h-[420vh]">
      <div className="stage-shell sticky top-0">
        <div className="stage-layers">
          <div className="absolute inset-0 z-0 opacity-[0.07]" aria-hidden="true"
            style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

          <div className="pointer-events-none absolute inset-0 z-30 bg-black transition-opacity duration-200" style={{ opacity: roomDark ? 0.9 : dim * 0.5 }} aria-hidden="true" />

          <Lightning active={offline && !reduced} seed={7} x1={0.78} y1={-0.02} x2={0.74} y2={0.34} distance={0.7} />

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-5 pt-20 sm:px-8 sm:pt-24">
            <div className="mb-5 grid grid-cols-[1fr_auto] items-start gap-4 sm:mb-8">
              <h2 className="display min-h-[2.4em] max-w-[26ch] text-[clamp(1.35rem,3.4vw,3rem)] [@media(max-height:560px)]:text-[1.1rem]">
                {stepText}
              </h2>
              <div className="hidden shrink-0 items-center gap-5 pt-1 md:flex">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`transition-colors ${offline ? 'text-[#FF8A5A]' : 'text-[#9FC4FF]'}`}>
                  <path d="M2 8.5a15 15 0 0 1 20 0" />
                  <path d="M5.5 12a10 10 0 0 1 13 0" />
                  <path d="M9 15.5a5 5 0 0 1 6 0" />
                  <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
                  {offline && <path d="M3 3l18 18" stroke="#FF8A5A" strokeWidth="1.6" />}
                </svg>
                <div className="hud space-y-1.5 text-right">
                  <div><span className="text-[#777]">signal</span> <span className={`tabular-nums ${signal === 0 ? 'text-[#FF8A5A]' : 'text-[#DCE8F8]'}`}>{signal}%</span></div>
                </div>
              </div>
            </div>

            <div className="grid items-stretch gap-3 sm:gap-4 lg:grid-cols-[0.9fr_0.8fr_1fr] [@media(max-height:560px)]:hidden">
              {/* Waiter phone */}
              <div className={`${stage === 'order' ? 'block' : 'hidden'} rounded-lg border border-white/15 bg-[#0A0A0A] p-4 transition-all duration-500 sm:p-5 lg:block [@media(max-height:560px)]:hidden`}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="hud text-[14px] text-[#8A8A8A] sm:text-[14px] ">Waiter app</span>
                </div>
                <div className="space-y-2">
                  {ORDER_ITEMS.map((item, i) => {
                    const show = p > 0.06 + i * 0.035;
                    return (
                      <div key={item} className="flex items-center gap-3 transition-all duration-500" style={{ opacity: show ? 1 : 0.15, transform: show ? 'translateY(0)' : 'translateY(8px)' }}>
                        <span className="flex h-4 w-4 items-center justify-center rounded-[3px] border border-[#9FC4FF]/50 bg-[#9FC4FF]/10 text-[14px] text-[#9FC4FF] sm:h-5 sm:w-5">{show ? '✓' : ''}</span>
                        <span className="text-[14px] text-[#D8D8D8] sm:text-[14px] ">{item}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-[14px] text-[#777]">Table 4</span>
                  <span className={`hud rounded border px-2 py-1 text-[14px] ${p > 0.18 ? 'border-[#9FC4FF]/40 text-[#9FC4FF]' : 'border-white/10 text-[#666]'}`}>
                    {p > 0.18 ? 'Sent' : 'Tapping'}
                  </span>
                </div>
              </div>

              {/* KOT */}
              <div className={`${stage === 'kot' ? 'block' : 'hidden'} rounded-lg border border-white/15 bg-[#0A0A0A] p-4 transition-all duration-500 sm:p-5 lg:block [@media(max-height:560px)]:hidden`}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="hud text-[14px] text-[#8A8A8A] sm:text-[14px] ">KOT</span>
                </div>
                <div className="min-h-[120px] rounded border border-white/10 bg-[#050505] p-3 font-mono text-[14px] leading-5 text-[#CFCFCF] sm:min-h-[150px] sm:text-[14px] ">
                  <p className="text-[#777]">----------------</p>
                  <p className="text-[#F2F2F2]">KOT #184 TABLE 4</p>
                  <p className="text-[#777]">----------------</p>
                  {ORDER_ITEMS.map((item, i) => (
                    <p key={item} style={{ opacity: p > 0.26 + i * 0.03 ? 1 : 0.15 }}>{item}</p>
                  ))}
                  <p className="text-[#777]">----------------</p>
                  <p style={{ opacity: kotVisible ? 1 : 0.2 }} className="text-[#9FC4FF]">{kotVisible ? 'PRINTED' : 'WAITING'}</p>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${kotVisible ? 'bg-[#9FC4FF]' : 'bg-[#444]'}`} />
                  <span className="text-[14px] text-[#777]">{kotVisible ? "Order doesn't get lost" : 'Ready'}</span>
                </div>
              </div>

              {/* Bill */}
              <div className={`${['bill', 'offline', 'sync'].includes(stage) ? 'block' : 'hidden'} relative z-20 rounded-lg border bg-[#0A0A0A] p-4 transition-all duration-500 sm:p-5 lg:block ${billVisible ? 'border-white/25' : 'border-white/15'}`}
                style={{ boxShadow: offline ? '0 0 40px rgba(159,196,255,0.16)' : 'none' }}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="hud text-[14px] text-[#8A8A8A] sm:text-[14px] ">Bill</span>
                  <span className="flex items-center gap-2">
                    <img src="/images/logo-pp.png" alt="" className={`h-5 w-auto invert ${offline ? 'flicker' : 'opacity-80'}`} width={60} height={20} />
                  </span>
                </div>
                {showToast && (
                  <div className="mb-3 flex flex-wrap items-center gap-2 rounded-full border border-[#FF8A5A]/40 bg-[#FF8A5A]/10 px-3 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A5A]" />
                    <span className="text-[14px] text-[#F2F2F2]">No internet. Billing continues.</span>
                  </div>
                )}
                <div className="space-y-1.5 text-[14px] sm:text-[14px] ">
                  <div className="flex justify-between text-[#AFAFAF]"><span>Subtotal</span><span className="tabular-nums">₹420.00</span></div>
                  <div className="flex justify-between text-[#AFAFAF]"><span>CGST</span><span className="tabular-nums">₹10.50</span></div>
                  <div className="flex justify-between text-[#AFAFAF]"><span>SGST</span><span className="tabular-nums">₹10.50</span></div>
                  <div className="my-2 h-px bg-white/10" />
                  <div className="flex justify-between text-[14px] font-medium text-[#F2F2F2] sm:text-[15px]"><span>Total</span><span className="tabular-nums">₹441.00</span></div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[14px] text-[#777]">GST-ready</span>
                  <span className={`hud rounded border px-2 py-1 text-[14px] ${billVisible ? 'border-green-400/40 text-green-300' : 'border-white/10 text-[#666]'}`}>
                    {billVisible ? 'Bill closed' : 'Pending'}
                  </span>
                </div>
                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between text-[14px] ">
                    <span className="text-[#777]">Cloud sync</span>
                    <span className={`transition-colors ${showSynced ? 'text-[#9FC4FF]' : offline ? 'text-[#888]' : 'text-[#777]'}`}>
                      {showSynced ? 'Synced ✓' : offline ? 'Waiting…' : 'Ready'}
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full bg-[#9FC4FF] transition-all duration-300" style={{ width: showSynced ? '100%' : offline ? '18%' : '60%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 hidden rounded-lg border border-white/15 bg-[#0A0A0A] p-4 [@media(max-height:560px)]:block">
              <div className="flex items-center justify-between gap-3">
                <img src="/images/logo-pp.png" alt="" className={`h-5 w-auto invert ${offline ? 'flicker' : 'opacity-80'}`} width={60} height={20} />
                <span className="hud text-[14px] text-[#8A8A8A] ">signal <span className="tabular-nums">{signal}%</span></span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 [@media(max-height:560px)]:hidden">
              <p className="display text-[clamp(2.2rem,6vw,5.5rem)] text-paper">100%</p>
              <p className="hud text-[#8A8A8A]">offline-capable billing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
