'use client';

import { useEffect } from 'react';

/**
 * Soft radial orange light that follows the pointer with frame-rate
 * independent damping. Cards marked `.spot-card` get a border glow
 * under the light. Touch devices keep the static ambient mesh.
 */
export default function Spotlight() {
  useEffect(() => {
    let reduced = false;
    let coarse = true;
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      coarse = window.matchMedia('(pointer: coarse)').matches;
    } catch { /* ignore */ }
    if (reduced || coarse) return;

    const el = document.querySelector('.spotlight');
    if (!el) return;
    const root = document.documentElement;
    const state = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.32, tx: 0, ty: 0 };
    state.tx = state.x;
    state.ty = state.y;

    const onMove = (e) => {
      state.tx = e.clientX;
      state.ty = e.clientY;
      el.classList.add('on');
      const card = e.target.closest?.('.spot-card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--lx', `${e.clientX - r.left}px`);
        card.style.setProperty('--ly', `${e.clientY - r.top}px`);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    let lastX = -1;
    let lastY = -1;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-7 * dt);
      state.x += (state.tx - state.x) * k;
      state.y += (state.ty - state.y) * k;
      if (Math.abs(state.x - lastX) < 0.05 && Math.abs(state.y - lastY) < 0.05) return;
      lastX = state.x;
      lastY = state.y;
      root.style.setProperty('--sx', `${state.x.toFixed(1)}px`);
      root.style.setProperty('--sy', `${state.y.toFixed(1)}px`);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <div className="spotlight" aria-hidden="true" />;
}
