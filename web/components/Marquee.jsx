'use client';

import { useEffect, useRef } from 'react';

/** CSS marquee whose speed follows scroll velocity. Pauses on hover (via CSS). */
export default function Marquee({ children, className = '', reverse = false, slow = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const v = Math.min(60, Math.abs(window.__scrollVelocity || 0));
      const boost = 1 + v * 0.045;
      el.style.setProperty('--marquee-boost', boost.toFixed(2));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={ref} className="overflow-hidden">
      <div className={`marquee-track ${slow ? 'slow' : ''} ${reverse ? 'reverse' : ''} ${className}`}>
        {children}
      </div>
    </div>
  );
}
