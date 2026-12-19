'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
import PsgvgMock from '@/components/PsgvgMock';
import { WORK } from '@/lib/content';

function CaseVisual({ item }) {
  return (
    <div data-velocity data-velocity-blur className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#0A0A0A] border border-white/10 rounded-sm overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(159,196,255,0.16), transparent 45%), radial-gradient(circle at 20% 80%, rgba(255,255,255,0.05), transparent 40%)' }} />
      {/* Desktop mockup */}
      <div className="absolute left-[6%] top-[10%] w-[68%] h-[72%] rounded-md border border-white/15 bg-[#111] shadow-2xl overflow-hidden">
        <div className="h-7 border-b border-white/10 bg-[#0C0C0C] flex items-center gap-1.5 px-3">
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="ml-3 hud text-[14px] text-[#666]">{item.name}</span>
        </div>
        <div className="p-4 sm:p-6">
          <div className="hud text-[14px] text-[#777] mb-3">{item.category}</div>
          <div className="space-y-2.5">
            <div className="h-2.5 w-[70%] bg-white/10 rounded" />
            <div className="h-2.5 w-[45%] bg-white/10 rounded" />
            <div className="h-2.5 w-[58%] bg-[#9FC4FF]/15 rounded" />
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="h-14 bg-white/[0.04] border border-white/10 rounded" />
              <div className="h-14 bg-white/[0.04] border border-white/10 rounded" />
              <div className="h-14 bg-[#9FC4FF]/[0.06] border border-[#9FC4FF]/20 rounded" />
            </div>
          </div>
        </div>
      </div>
      {/* Phone mockup */}
      <div className="absolute right-[8%] bottom-[8%] w-[18%] h-[58%] rounded-[14px] border border-white/20 bg-[#0B0B0B] shadow-2xl overflow-hidden">
        <div className="mx-auto mt-2 w-8 h-1 rounded-full bg-white/20" />
        <div className="p-2 mt-2 space-y-1.5">
          <div className="h-1.5 w-full bg-white/10 rounded" />
          <div className="h-1.5 w-2/3 bg-white/10 rounded" />
          <div className="h-6 w-full bg-[#9FC4FF]/10 border border-[#9FC4FF]/20 rounded mt-2" />
          <div className="h-6 w-full bg-white/[0.04] border border-white/10 rounded" />
        </div>
      </div>
      {/* Placeholder label */}
      <div className="absolute left-4 bottom-4">
        <Placeholder>[Add: project photo / screenshot]</Placeholder>
      </div>
    </div>
  );
}

export default function WorkSlider() {
  const [index, setIndex] = useState(0);
  const total = WORK.length;
  const trackRef = useRef(null);
  const pointer = useRef({ down: false, x: 0, moved: false });

  const go = (n) => setIndex((n + total) % total);
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onPointerDown = (e) => { pointer.current = { down: true, x: e.clientX, moved: false }; };
  const onPointerMove = (e) => {
    if (!pointer.current.down) return;
    if (Math.abs(e.clientX - pointer.current.x) > 30) pointer.current.moved = true;
  };
  const onPointerUp = (e) => {
    if (!pointer.current.down) return;
    const dx = e.clientX - pointer.current.x;
    if (pointer.current.moved) {
      if (dx < -40) next();
      if (dx > 40) prev();
    }
    pointer.current.down = false;
  };

  const item = WORK[index];

  return (
    <section data-scene="work" className="bg-black text-paper section-pad border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="flex items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2 data-velocity className="display text-[clamp(1.9rem,5.5vw,5rem)] max-w-[900px]">
              Work
            </h2>
            <div className="hidden sm:flex items-center gap-4">
              <span className="hud text-[14px] text-[#A8A8A8] tabular-nums ">
                <span className="text-paper">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[#666]"> — </span>
                <span>{String(total).padStart(2, '0')}</span>
              </span>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="select-none"
          style={{ touchAction: 'pan-y' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-end">
            <Reveal>
              <div data-cursor-view>
                {item.id === '01' ? <PsgvgMock /> : <CaseVisual item={item} />}
              </div>
            </Reveal>
            <div className="pb-2">
              <div className="flex items-center gap-3 mb-5">
                <span className="hud text-[14px] text-[#777]">{item.place}</span>
                <span className="w-4 h-px bg-white/20" aria-hidden="true" />
                <span className="hud text-[14px] text-[#777]">{item.category}</span>
              </div>
              <h3 data-velocity className="display text-[clamp(2.2rem,5vw,4.5rem)] text-paper mb-5">{item.name}</h3>
              <p className="text-[17px] leading-7 text-[#B8B8B8] max-w-[420px]">{item.result}</p>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-[44px] items-center gap-3 border-b border-white/30 pb-0.5 text-[14px] text-paper transition-colors hover:border-white">
                  Visit site <span aria-hidden="true">↗</span>
                </a>
              ) : null}

              <div className="mt-10 flex items-center gap-4">
                <button type="button" onClick={prev} className="pill !px-4 !py-3" aria-label="Previous project">
                  <span aria-hidden="true">←</span>
                </button>
                <button type="button" onClick={next} className="pill !px-4 !py-3" aria-label="Next project">
                  <span aria-hidden="true">→</span>
                </button>
                <span className="sm:hidden hud text-[14px] text-[#A8A8A8] tabular-nums ml-2">
                  {String(index + 1).padStart(2, '0')} — {String(total).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex gap-2">
          {WORK.map((w, i) => (
            <button key={w.id} type="button" aria-label={`Go to ${w.name}`} onClick={() => setIndex(i)}
              className={`h-px flex-1 transition-all ${i === index ? 'bg-white' : 'bg-white/20 hover:bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
