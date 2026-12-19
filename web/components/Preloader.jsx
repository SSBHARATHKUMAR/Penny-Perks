'use client';

import { useEffect, useRef, useState } from 'react';
import { sampleLogoPoints } from '@/lib/logo';
import { buildBolt } from '@/lib/lightning';
import { mulberry32 } from '@/lib/math';

/**
 * First-load preloader: the logo assembles from particles, a small bolt
 * strikes it, it glows and dissolves into the hero. Hairline progress only.
 */
export default function Preloader() {
  const canvasRef = useRef(null);
  const [done, setDone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const finish = (fade = true) => {
      try { sessionStorage.setItem('pp_pre', '1'); } catch { /* ignore */ }
      window.dispatchEvent(new Event('pp:ready'));
      if (fade) {
        setFading(true);
        setTimeout(() => setDone(true), 480);
      } else {
        setDone(true);
      }
    };
    let seen = false;
    try { seen = !!sessionStorage.getItem('pp_pre'); } catch { /* ignore */ }
    const conn = navigator.connection;
    const slow = !!(conn && (conn.saveData || /(^|-)2g$|3g/.test(conn.effectiveType || '')));
    if (seen || slow) {
      finish(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let disposed = false;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let start = performance.now();
    const DURATION = reduced ? 500 : 1200;

    const run = async () => {
      const points = await sampleLogoPoints(reduced ? 60 : 170, 11);
      if (disposed) return;
      const rng = mulberry32(5);
      const scale = Math.min(w, h) * 0.15;
      const parts = points.map((p, i) => ({
        x: rng() * w,
        y: rng() * h,
        vx: 0,
        vy: 0,
        tx: w / 2 + p.x * scale,
        ty: h / 2 + p.y * scale,
        delay: (i / points.length) * 0.35,
        a: 0,
      }));

      let last = performance.now();
      const tick = (now) => {
        if (disposed) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const t = Math.min(1, (now - start) / DURATION);
        ctx.clearRect(0, 0, w, h);

        const gather = reduced ? 1 : Math.min(1, Math.max(0, (t - 0.08) / 0.55));
        const strike = !reduced && t > 0.52 && t < 0.72;
        const dissolve = reduced ? 1 : Math.max(0, (t - 0.72) / 0.28);
        const glow = Math.max(0, Math.min(1, (t - 0.45) / 0.2)) * (1 - dissolve);

        // particle logo
        for (const p of parts) {
          const g = Math.max(0, Math.min(1, (gather - p.delay) / 0.6));
          const k = 1 - Math.exp(-6 * dt);
          p.x += (p.tx - p.x) * k * g;
          p.y += (p.ty - p.y) * k * g;
          p.a = g * (1 - dissolve);
          if (dissolve > 0) {
            p.x += Math.cos(p.tx * 0.01 + p.ty * 0.02) * dissolve * 18 * dt * 60 * 0.016;
            p.y -= dissolve * 26 * dt;
          }
          if (p.a <= 0.01) continue;
          ctx.globalAlpha = p.a * (0.55 + glow * 0.45);
          ctx.fillStyle = glow > 0.4 ? '#EAF2FF' : '#CFCFCF';
          if (glow > 0.05) {
            ctx.shadowColor = '#9FC4FF';
            ctx.shadowBlur = 14 * glow;
          } else {
            ctx.shadowBlur = 0;
          }
          const s = 1.6 + glow * 0.8;
          ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        }
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        // small bolt striking the logo
        if (strike) {
          const lines = buildBolt({ seed: 77, x1: 0.58, y1: 0.08, x2: 0.5, y2: 0.52, forks: 2 });
          const env = t < 0.58 ? 1 : t < 0.62 ? 0.2 : t < 0.67 ? 0.8 : 0.15;
          ctx.globalCompositeOperation = 'lighter';
          for (const [lw, alpha, col] of [[8, 0.06, '#9FC4FF'], [3, 0.25, '#CFE0FF'], [1, 1, '#FFFFFF']]) {
            ctx.strokeStyle = col;
            ctx.lineWidth = lw;
            ctx.globalAlpha = env * alpha;
            ctx.shadowColor = '#9FC4FF';
            ctx.shadowBlur = 16;
            for (const line of lines) {
              ctx.beginPath();
              line.forEach(([x, y], i) => {
                if (i === 0) ctx.moveTo(x * w, y * h);
                else ctx.lineTo(x * w, y * h);
              });
              ctx.stroke();
            }
          }
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 0;
        }

        // hairline progress
        const barW = Math.min(220, w * 0.4);
        const bx = (w - barW) / 2;
        const by = h - Math.max(48, h * 0.08);
        ctx.fillStyle = 'rgba(242,242,242,0.12)';
        ctx.fillRect(bx, by, barW, 1);
        ctx.fillStyle = 'rgba(242,242,242,0.85)';
        ctx.fillRect(bx, by, barW * t, 1);

        if (t >= 1 && !reduced) {
          finish();
          return;
        }
        if (reduced && t >= 1) {
          finish();
          return;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    run();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (done) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-500 ${fading ? 'opacity-0' : 'opacity-100'}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <span className="sr-only">Loading Penny Perks</span>
    </div>
  );
}
