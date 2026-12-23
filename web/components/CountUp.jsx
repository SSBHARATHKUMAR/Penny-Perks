'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Count-up number (power3.out) that fires one soft ring pulse when it lands.
 * Reduced motion jumps straight to the final value, no pulse.
 */
export default function CountUp({ value = 0, suffix = '', prefix = '', duration = 1500, className = '', ringClassName = '' }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [pulse, setPulse] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }
    if (reduced) { setN(value); return; }

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const e = 1 - Math.pow(1 - t, 3);
        setN(Math.round(e * value));
        if (t < 1) raf = requestAnimationFrame(tick);
        else {
          setPulse(true);
          setTimeout(() => setPulse(false), 1000);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || done.current) return;
      done.current = true;
      run();
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [value, duration]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      <span aria-hidden="true" className="tabular-nums">{prefix}{n}{suffix}</span>
      <span className="sr-only">{prefix}{value}{suffix}</span>
      <span className={`counter-ring ${ringClassName} ${pulse ? 'pulse' : ''}`} aria-hidden="true" />
    </span>
  );
}
