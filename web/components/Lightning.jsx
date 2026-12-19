'use client';

import { useEffect, useRef } from 'react';
import { buildBolt, strikeEnvelope } from '@/lib/lightning';
import { hashSeed } from '@/lib/math';
import { playThunder } from '@/lib/audio';

/**
 * Procedural lightning overlay (canvas 2D).
 * Deterministic per `seed` so scrubbing backwards replays the same bolt.
 */
export default function Lightning({
  active = false,
  seed = 1,
  className = '',
  x1 = 0.68,
  y1 = -0.04,
  x2 = 0.52,
  y2 = 0.58,
  intensity = 1,
  distance = 1,
  thunder = true,
}) {
  const canvasRef = useRef(null);
  const flashRef = useRef(null);
  const rafRef = useRef(0);
  const lastSeed = useRef(-1);
  const lastActive = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const flash = flashRef.current;
    if (!canvas || !flash) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(2, Math.round(parent.clientWidth * dpr));
      canvas.height = Math.max(2, Math.round(parent.clientHeight * dpr));
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const fire = () => {
      cancelAnimationFrame(rafRef.current);
      const lines = buildBolt({ seed: hashSeed(seed * 13.37), x1, y1, x2, y2 });
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      const start = performance.now();
      if (thunder && !reduced) playThunder(distance);

      const draw = (now) => {
        const t = now - start;
        const env = reduced ? (t < 220 ? 0.5 - t / 440 : 0) : strikeEnvelope(t);
        ctx.clearRect(0, 0, W, H);
        if (env > 0.01) {
          ctx.globalCompositeOperation = 'lighter';
          // glow passes
          const passes = [
            { w: 9, a: 0.05, c: '#9FC4FF' },
            { w: 4, a: 0.18, c: '#CFE0FF' },
            { w: 1.2, a: 0.95, c: '#FFFFFF' },
          ];
          for (const pass of passes) {
            ctx.strokeStyle = pass.c;
            ctx.lineWidth = pass.w;
            ctx.globalAlpha = Math.min(1, env) * pass.a * intensity;
            ctx.shadowColor = '#9FC4FF';
            ctx.shadowBlur = 18 * intensity;
            for (const line of lines) {
              ctx.beginPath();
              line.forEach(([x, y], i) => {
                const px = x * W;
                const py = y * H;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              });
              ctx.stroke();
            }
          }
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 0;
          ctx.globalCompositeOperation = 'source-over';
        }
        if (flash) {
          flash.style.opacity = String(Math.min(0.22, env * 0.22 * intensity));
        }
        if (t < 760) rafRef.current = requestAnimationFrame(draw);
        else {
          ctx.clearRect(0, 0, W, H);
          if (flash) flash.style.opacity = '0';
        }
      };
      rafRef.current = requestAnimationFrame(draw);
    };

    if (active && (!lastActive.current || seed !== lastSeed.current)) fire();
    lastActive.current = active;
    lastSeed.current = seed;

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [active, seed, intensity, distance, thunder, x1, y1, x2, y2]);

  return (
    <div className={`pointer-events-none absolute inset-0 z-20 ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={flashRef} className="absolute inset-0 bg-[#DCE8FF] opacity-0 transition-opacity duration-100" />
    </div>
  );
}
