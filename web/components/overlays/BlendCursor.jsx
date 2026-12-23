'use client';

import { useEffect, useRef } from 'react';

/**
 * Custom desktop cursor (fine pointer only):
 *   · 10px dot that tracks the pointer instantly
 *   · 36px ring that follows with `1 - exp(-k·dt)` damping
 *   · ring grows to 64px with a label (View / Drag / Next) over links, cards
 *     and sliders, and becomes an orange gradient disc over buttons
 *   · native cursor is hidden only after the custom one has initialised,
 *     restored over text fields, and never touched on touch/reduced motion
 */
export default function BlendCursor() {
  const layerRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    let fine = false;
    let reduced = false;
    try {
      fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch { /* ignore */ }
    if (!fine || reduced) return;

    const layer = layerRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!layer || !dot || !ring || !labelEl) return;

    const isTextTarget = (target) =>
      !!(target && target.closest && target.closest('input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'));

    const describe = (target) => {
      if (!target || !target.closest || isTextTarget(target)) return null;
      const labelled = target.closest('[data-cursor-label]');
      const button = target.closest('button, .btn, [role="button"], input[type="submit"]');
      if (button) {
        return { active: true, button: true, label: button.getAttribute('data-cursor-label') || '' };
      }
      if (labelled) {
        return { active: true, button: false, label: labelled.getAttribute('data-cursor-label') || 'View' };
      }
      if (target.closest('.snap-track')) {
        return { active: true, button: false, label: 'Drag' };
      }
      if (target.closest('a[href], summary')) {
        return { active: true, button: false, label: 'View' };
      }
      if (target.closest('article, .hover-card, .glass-card, .spot-card')) {
        return { active: true, button: false, label: 'View' };
      }
      return { active: false, button: false, label: '' };
    };

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let last = performance.now();
    let initialised = false;

    const show = () => {
      layer.classList.add('is-visible');
      layer.classList.remove('is-hidden');
      document.body.classList.add('cursor-active');
    };

    const hide = () => {
      layer.classList.remove('is-visible');
      document.body.classList.remove('cursor-active');
      ring.classList.remove('is-down');
    };

    const applyTarget = (target) => {
      if (isTextTarget(target)) {
        layer.classList.add('is-hidden');
        document.body.classList.remove('cursor-active');
        ring.classList.remove('is-active', 'is-button');
        return;
      }
      layer.classList.remove('is-hidden');
      if (initialised) document.body.classList.add('cursor-active');
      const info = describe(target);
      if (!info) {
        ring.classList.remove('is-active', 'is-button');
        return;
      }
      ring.classList.toggle('is-active', info.active);
      ring.classList.toggle('is-button', info.button);
      labelEl.textContent = info.label;
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!initialised) {
        initialised = true;
        x = tx;
        y = ty;
        ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      if (!isTextTarget(e.target)) show();
      applyTarget(e.target);
    };
    const onOver = (e) => applyTarget(e.target);
    const onDown = () => ring.classList.add('is-down');
    const onUp = () => ring.classList.remove('is-down');
    const onLeave = () => hide();
    const onMouseOut = (e) => { if (!e.relatedTarget) hide(); };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mouseout', onMouseOut, { passive: true });
    window.addEventListener('blur', onLeave);

    let raf = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-12 * dt);
      x += (tx - x) * k;
      y += (ty - y) * k;
      ring.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('pointerleave', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('blur', onLeave);
      document.body.classList.remove('cursor-active');
    };
  }, []);

  return (
    <div ref={layerRef} className="cursor-layer" aria-hidden="true">
      <span ref={dotRef} className="cursor-dot" />
      <span ref={ringRef} className="cursor-ring">
        <span className="cursor-ring-inner" />
        <span ref={labelRef} className="cursor-label" />
      </span>
    </div>
  );
}
