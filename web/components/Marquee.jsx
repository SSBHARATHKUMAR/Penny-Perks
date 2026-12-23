'use client';

import { useEffect, useRef } from 'react';

/** CSS marquee whose speed follows scroll velocity. Pauses on hover (via CSS). */
export default function Marquee({ children, className = '', reverse = false, slow = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current?.querySelector('.marquee-track');
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Drive the existing CSS animation through the Web Animations API.
    // Rewriting animation-duration every frame (the old approach) makes the
    // animation jump, because its current time is re-interpreted against the
    // new duration. playbackRate changes speed without losing progress.
    let animations = el.getAnimations();
    let current = 1;
    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!animations.length) animations = el.getAnimations();
      const v = Math.min(60, Math.abs(window.__scrollVelocity || 0));
      const boost = 1 + v * 0.045;
      // Critically damped-ish approach keeps speed changes smooth.
      current += (boost - current) * 0.12;
      for (const anim of animations) anim.playbackRate = current;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      for (const anim of animations) anim.playbackRate = 1;
    };
  }, []);

  return (
    <div ref={ref} className="overflow-hidden">
      <div className={`marquee-track ${slow ? 'slow' : ''} ${reverse ? 'reverse' : ''} ${className}`}>
        {children}
      </div>
    </div>
  );
}
