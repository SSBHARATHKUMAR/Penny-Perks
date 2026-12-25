'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import PsgvgMock from '@/components/PsgvgMock';
import MaskReveal from '@/components/MaskReveal';
import SectionLabel from '@/components/SectionLabel';
import { WORK } from '@/lib/content';

function CaseVisual({ item }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0D0D0F]">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(circle at 72% 28%, rgba(255,106,26,0.18), transparent 46%), radial-gradient(circle at 18% 82%, rgba(255,178,122,0.08), transparent 42%)' }}
      />
      <div className="absolute left-[6%] top-[10%] h-[72%] w-[68%] overflow-hidden rounded-md border border-white/15 bg-[#111113] shadow-2xl">
        <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#0C0C0E] px-3">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="hud ml-3 text-[11px] text-[#666]">{item.name}</span>
        </div>
        <div className="p-4 sm:p-6">
          <div className="hud mb-3 text-[11px] text-[#777]">{item.category}</div>
          <div className="space-y-2.5">
            <div className="h-2.5 w-[70%] rounded bg-white/10" />
            <div className="h-2.5 w-[45%] rounded bg-white/10" />
            <div className="h-2.5 w-[58%] rounded bg-penny/20" />
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="h-14 rounded border border-white/10 bg-white/[0.04]" />
              <div className="h-14 rounded border border-white/10 bg-white/[0.04]" />
              <div className="h-14 rounded border border-penny/25 bg-penny/[0.08]" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[8%] right-[8%] h-[58%] w-[18%] overflow-hidden rounded-[14px] border border-white/20 bg-[#0B0B0D] shadow-2xl">
        <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-white/20" />
        <div className="mt-2 space-y-1.5 p-2">
          <div className="h-1.5 w-full rounded bg-white/10" />
          <div className="h-1.5 w-2/3 rounded bg-white/10" />
          <div className="mt-2 h-6 w-full rounded border border-penny/25 bg-penny/10" />
          <div className="h-6 w-full rounded border border-white/10 bg-white/[0.04]" />
        </div>
      </div>
    </div>
  );
}

export default function WorkSlider() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const go = (dir) => {
    const t = trackRef.current;
    if (!t) return;
    const next = (index + dir + WORK.length) % WORK.length;
    const card = t.children[next];
    if (card) t.scrollTo({ left: card.offsetLeft - t.offsetLeft, behavior: 'smooth' });
    setIndex(next);
  };

  const onScroll = () => {
    const t = trackRef.current;
    if (!t) return;
    let best = 0;
    let min = Infinity;
    Array.from(t.children).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - t.offsetLeft - t.scrollLeft);
      if (d < min) { min = d; best = i; }
    });
    setIndex(best);
  };

  return (
    <section data-scene="work" className="section-pad relative overflow-hidden border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="07">Selected work</SectionLabel>
            <MaskReveal
              as="h2"
              className="mt-5 max-w-[16ch] font-display text-[clamp(2rem,5.4vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.025em]"
              lines={[<>From the frontier.</>]}
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="hud mr-2 tabular-nums text-[#8A8A90]" aria-live="polite">
              <span className="text-paper">{String(index + 1).padStart(2, '0')}</span>
              <span className="px-1 text-[#55555A]">/</span>
              {String(WORK.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => go(-1)} className="btn btn-secondary btn-icon" aria-label="Previous project" data-cursor-label="Prev">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => go(1)} className="btn btn-secondary btn-icon" aria-label="Next project" data-cursor-label="Next">
              <span aria-hidden="true">→</span>
            </button>
            <Link href="/customers" className="ml-2 hidden min-h-[48px] items-center gap-2 text-[14px] text-paper sm:inline-flex">
              Explore all <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="snap-track mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-cursor-label="Drag"
        >
          {WORK.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.04} className="w-[86%] min-w-0 shrink-0 snap-start sm:w-[480px] lg:w-[560px]">
              <article className="glass-card spot-card flex h-full flex-col">
                <div className="img-reveal relative aspect-[16/11] border-b border-white/10 sm:aspect-[16/10]">
                  {item.id === '01' ? (
                    <div className="h-full w-full overflow-hidden bg-[#0D0D0F] p-4">
                      <PsgvgMock className="h-full" />
                    </div>
                  ) : item.image ? (
                    <div className="relative h-full w-full overflow-hidden bg-[#0D0D0F]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.name}
                        fill
                        sizes="(min-width: 1024px) 560px, (min-width: 640px) 480px, 86vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <CaseVisual item={item} />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="hud text-penny">{item.id}</span>
                    <span className="h-px w-5 bg-white/20" aria-hidden="true" />
                    <span className="hud text-[#77777D]">{item.place}</span>
                    <span className="hud text-[#77777D]">· {item.category}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-none tracking-[-0.025em] text-paper">
                    {item.name}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-[14px] leading-6 text-[#A6A6AC]">{item.result}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-[48px] items-center gap-2 self-start border-b border-white/20 text-[14px] text-paper transition-colors hover:border-white"
                    >
                      Visit site <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <Link href="/customers" className="inline-flex min-h-[48px] items-center gap-2 text-[14px] text-paper sm:hidden">
            Explore all <span aria-hidden="true">↗</span>
          </Link>
          <div className="ml-auto flex gap-2">
            {WORK.map((w, i) => (
              <button
                key={w.id}
                type="button"
                aria-label={`Go to ${w.name}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => go(i - index)}
                className="group flex h-12 w-12 items-center justify-center sm:w-14"
              >
                <span className={`h-px w-full transition-colors ${i === index ? 'bg-penny' : 'bg-white/20 group-hover:bg-white/40'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
