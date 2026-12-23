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
    // The bolt is static for the whole 760ms strike (only its envelope changes),
    // so render the three glow passes once into an offscreen buffer and blit it
    // with the animated alpha. Keeps the hand-drawn glow without re-running
    // shadowBlur over the full stage every frame.
    const cache = document.createElement('canvas');
    const cacheCtx = cache.getContext('2d');
    let dpr = 1;
    let liveLines = null;

    // Paint the bolt + glow into the offscreen buffer at full intensity.
    // Called once per strike and again if the stage is resized mid-strike.
    const paintCache = () => {
      if (!cacheCtx || !liveLines) return;
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      cacheCtx.setTransform(1, 0, 0, 1, 0, 0);
      cacheCtx.clearRect(0, 0, cache.width, cache.height);
      cacheCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cacheCtx.globalCompositeOperation = 'lighter';
      cacheCtx.globalAlpha = 1;
      const passes = [
        { w: 9, a: 0.05, c: '#FFB27A' },
        { w: 4, a: 0.18, c: '#FFE3C9' },
        { w: 1.2, a: 0.95, c: '#FFFFFF' },
      ];
      for (const pass of passes) {
        cacheCtx.strokeStyle = pass.c;
        cacheCtx.lineWidth = pass.w;
        cacheCtx.globalAlpha = pass.a * intensity;
        cacheCtx.shadowColor = '#FFB27A';
        cacheCtx.shadowBlur = 18 * intensity;
        for (const line of liveLines) {
          cacheCtx.beginPath();
          line.forEach(([x, y], i) => {
            const px = x * W;
            const py = y * H;
            if (i === 0) cacheCtx.moveTo(px, py);
            else cacheCtx.lineTo(px, py);
          });
          cacheCtx.stroke();
        }
      }
      cacheCtx.globalAlpha = 1;
      cacheCtx.shadowBlur = 0;
      cacheCtx.globalCompositeOperation = 'source-over';
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const mobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      const cw = Math.max(2, Math.round(parent.clientWidth * dpr));
      const ch = Math.max(2, Math.round(parent.clientHeight * dpr));
      const changed = canvas.width !== cw || canvas.height !== ch;
      if (changed) {
        canvas.width = cw;
        canvas.height = ch;
        cache.width = cw;
        cache.height = ch;
      }
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // The ResizeObserver's initial callback fires after `fire()` starts;
      // repaint the cached bolt only when the backing size actually changed.
      if (changed && liveLines) paintCache();
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const fire = () => {
      cancelAnimationFrame(rafRef.current);
      liveLines = buildBolt({ seed: hashSeed(seed * 13.37), x1, y1, x2, y2 });
      const start = performance.now();
      if (thunder && !reduced) playThunder(distance);
      paintCache();

      const draw = (now) => {
        const t = now - start;
        const env = reduced ? (t < 220 ? 0.5 - t / 440 : 0) : strikeEnvelope(t);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (env > 0.01) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = Math.min(1, env);
          ctx.drawImage(cache, 0, 0);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = 'source-over';
        }
        if (flash) {
          flash.style.opacity = String(Math.min(0.22, env * 0.22 * intensity));
        }
        if (t < 760) rafRef.current = requestAnimationFrame(draw);
        else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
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
    <div
      className={`pointer-events-none absolute inset-0 z-20 ${className}`}
      aria-hidden="true"
      style={{ display: active ? 'block' : 'none' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={flashRef} className="absolute inset-0 bg-[#FFF3E8] opacity-0 transition-opacity duration-100" />
    </div>
  );
}
