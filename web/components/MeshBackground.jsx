'use client';

import { useEffect, useRef } from 'react';

/**
 * Fixed background of three soft radial blobs whose position follows scroll
 * progress with damping. Writes transforms straight onto the blob elements
 * (not CSS variables on the root) and throttles to ~15fps: it is an ambient
 * background, and this keeps scrolling at full frame rate.
 */
export default function MeshBackground() {
  const ref = useRef(null);

  useEffect(() => {
    let reduced = false;
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch { /* ignore */ }
    if (reduced) return;

    const root = ref.current;
    if (!root) return;
    const blobs = [
      root.querySelector('.mesh-blob-a'),
      root.querySelector('.mesh-blob-b'),
      root.querySelector('.mesh-blob-c'),
    ];
    if (blobs.some((b) => !b)) return;

    let target = 0;
    let p = 0;
    let raf = 0;
    let last = performance.now();
    let lastApplied = -1;
    let lastWrite = 0;

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      target = Math.min(1, Math.max(0, window.scrollY / max));
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-4 * dt);
      p += (target - p) * k;
      if (Math.abs(p - lastApplied) < 0.001 || now - lastWrite < 100) return;
      lastApplied = p;
      lastWrite = now;
      blobs[0].style.transform = `translate3d(${(14 + p * 12).toFixed(2)}vmax, ${(4 + p * 10).toFixed(2)}vmax, 0)`;
      blobs[1].style.transform = `translate3d(${(-6 - p * 10).toFixed(2)}vmax, ${(18 + p * 8).toFixed(2)}vmax, 0)`;
      blobs[2].style.transform = `translate3d(${(44 - p * 10).toFixed(2)}vmax, ${(-64 + p * 6).toFixed(2)}vmax, 0)`;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="mesh-field" aria-hidden="true">
      <div className="mesh-blob mesh-blob-a" />
      <div className="mesh-blob mesh-blob-b" />
      <div className="mesh-blob mesh-blob-c" />
      <div className="mesh-grid" />
    </div>
  );
}
