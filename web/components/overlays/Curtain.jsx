'use client';

import { useEffect, useState } from 'react';

/**
 * Page-load curtain: four vertical panels slide up with a staggered
 * expo.inOut while the monogram draws itself in the centre.
 * Skipped on repeat visits, reduced motion, or slow connections.
 * The container never captures pointer events, and everything is gone
 * within 1.5s so it can never block interaction.
 */
export default function Curtain() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let reduced = false;
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch { /* ignore */ }
    let seen = false;
    try { seen = !!sessionStorage.getItem('pp_curtain'); } catch { /* ignore */ }
    const conn = navigator.connection;
    const slow = !!(conn && (conn.saveData || /(^|-)2g$|3g/.test(conn.effectiveType || '')));
    const smallViewport = window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(pointer: coarse)').matches;
    const coarse = smallViewport;
    if (reduced || seen || slow) return;
    try { sessionStorage.setItem('pp_curtain', '1'); } catch { /* ignore */ }
    const lite = smallViewport || coarse;
    const hold = lite ? 950 : 1500;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), hold);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="curtain" aria-hidden="true">
      <span className="curtain-panel" />
      <span className="curtain-panel" />
      <span className="curtain-panel" />
      <span className="curtain-panel" />
      <div className="curtain-logo">
        <svg width="76" height="76" viewBox="0 0 76 76" fill="none" stroke="#FF6A1A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M25 62 V14 H41 a13 13 0 0 1 0 26 H25" />
          <path d="M36 20 h6 a7 7 0 0 1 0 14 h-6" />
          <path d="M50 62 h8" />
        </svg>
      </div>
    </div>
  );
}
