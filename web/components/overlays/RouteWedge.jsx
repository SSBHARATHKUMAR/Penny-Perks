'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/**
 * Route-transition overlay: an orange wedge wipes in with clip-path,
 * the new page mounts underneath, then the wedge wipes out.
 * Navigation is never delayed by the animation.
 */
export default function RouteWedge() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState('start');
  const timers = useRef([]);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;

    let reduced = false;
    let lite = false;
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      lite = document.documentElement.classList.contains('lite');
    } catch { /* ignore */ }
    if (reduced) return;

    timers.current.forEach(clearTimeout);
    setActive(true);
    setPhase('start');
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPhase('in'));
    });
    timers.current = [
      setTimeout(() => setPhase('out'), lite ? 340 : 620),
      setTimeout(() => setActive(false), lite ? 760 : 1200),
    ];
    return () => {
      cancelAnimationFrame(raf);
      timers.current.forEach(clearTimeout);
    };
  }, [pathname]);

  if (!active) return null;

  return (
    <>
      <div className="route-wedge-back" data-phase={phase} aria-hidden="true" />
      <div className="route-wedge" data-phase={phase} aria-hidden="true" />
    </>
  );
}
