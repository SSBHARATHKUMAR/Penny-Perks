'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Preloader from './Preloader';
import Dust from './Dust';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

export default function Shell({ children }) {
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState('idle');
  const prevPath = useRef(pathname);
  const cursorRef = useRef(null);
  const lensRef = useRef(null);
  const trailRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const rafRef = useRef(0);

  // Route transition: lightning flash → black wipe
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    setPhase('flash');
    const t1 = setTimeout(() => setPhase('cover'), 110);
    const t2 = setTimeout(() => {
      window.scrollTo(0, 0);
      setPhase('reveal');
    }, 420);
    const t3 = setTimeout(() => setPhase('idle'), 760);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  // Lenis smooth scroll + scroll velocity
  useEffect(() => {
    if (reduced || window.__ppNoLenis) return;
    let lenis;
    let raf;
    let cancelled = false;
    (async () => {
      const { default: Lenis } = await import('lenis');
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.2,
      });
      window.__lenis = lenis;
      const loop = (time) => {
        lenis.raf(time);
        window.__scrollVelocity = lenis.velocity || 0;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();
    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, [reduced]);

  // Scroll-velocity skew / scale / motion blur on marked elements
  useEffect(() => {
    if (reduced) return;
    let raf;
    let frame = 0;
    let cached = [];
    const refresh = () => {
      cached = Array.from(document.querySelectorAll('[data-velocity]'));
    };
    refresh();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      frame++;
      if (frame % 30 === 0) refresh();
      const v = Math.max(-40, Math.min(40, window.__scrollVelocity || 0));
      const mag = Math.abs(v);
      for (const el of cached) {
        const skew = Math.max(-3, Math.min(3, v * 0.06));
        el.style.transform = `skewY(${skew.toFixed(2)}deg) scale(${(1 + Math.min(0.02, mag * 0.0006)).toFixed(3)})`;
        if (el.hasAttribute('data-velocity-blur')) {
          el.style.filter = mag > 6 ? `blur(${Math.min(1.6, mag * 0.035).toFixed(2)}px)` : 'none';
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      cached.forEach((el) => { el.style.transform = ''; el.style.filter = ''; });
    };
  }, [reduced]);

  // Cursor: dot + mask-reveal lens + fading light trail
  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.body.classList.add('cursor-active');
    const dot = cursorRef.current;
    const lens = lensRef.current;
    const trail = trailRef.current;
    if (!dot || !lens || !trail) return;
    const tctx = trail.getContext('2d');
    const dots = [];

    const resizeTrail = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      trail.width = Math.round(window.innerWidth * dpr);
      trail.height = Math.round(window.innerHeight * dpr);
      trail.style.width = `${window.innerWidth}px`;
      trail.style.height = `${window.innerHeight}px`;
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeTrail();

    const onMove = (e) => {
      pointer.current.tx = e.clientX;
      pointer.current.ty = e.clientY;
      dot.classList.add('visible');
      dots.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (dots.length > 40) dots.shift();

      // mask lens positioning
      const target = e.target.closest?.('[data-mask]');
      if (target) {
        const r = target.getBoundingClientRect();
        const src = target.getAttribute('data-mask-src') || target.querySelector('img')?.currentSrc || target.querySelector('img')?.src;
        if (src) {
          lens.style.transform = `translate(${e.clientX - 90}px, ${e.clientY - 90}px)`;
          lens.style.backgroundImage = `url("${src}")`;
          lens.style.backgroundSize = `${r.width}px ${r.height}px`;
          lens.style.backgroundPosition = `${r.left - (e.clientX - 90)}px ${r.top - (e.clientY - 90)}px`;
          lens.style.opacity = '1';
        } else {
          lens.style.opacity = '0';
        }
      } else {
        lens.style.opacity = '0';
      }
    };
    const onLeave = () => {
      dot.classList.remove('visible');
      if (lens) lens.style.opacity = '0';
    };
    const onOver = (e) => {
      const t = e.target.closest('a, button, [role="button"], [data-cursor]');
      if (t) {
        dot.classList.add('hovered');
        const view = t.closest('[data-cursor-view]');
        if (view) dot.classList.add('view');
        else dot.classList.remove('view');
      } else {
        dot.classList.remove('hovered', 'view');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver);
    window.addEventListener('resize', resizeTrail);
    document.addEventListener('mouseleave', onLeave);

    let last = performance.now();
    const tick = (now) => {
      rafRef.current = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-16 * dt);
      pointer.current.x += (pointer.current.tx - pointer.current.x) * k;
      pointer.current.y += (pointer.current.ty - pointer.current.y) * k;
      const x = pointer.current.x;
      const y = pointer.current.y;
      dot.style.transform = `translate(${x}px, ${y}px)`;

      tctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      tctx.globalCompositeOperation = 'lighter';
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.life -= dt / 0.6;
        if (d.life <= 0) { dots.splice(i, 1); continue; }
        tctx.beginPath();
        tctx.fillStyle = `rgba(159,196,255,${0.22 * d.life})`;
        tctx.arc(d.x, d.y, 2.4 * d.life, 0, Math.PI * 2);
        tctx.fill();
      }
      tctx.globalCompositeOperation = 'source-over';
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('resize', resizeTrail);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('cursor-active');
    };
  }, [reduced]);

  // Favicon: subtle pulse on tab focus
  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    let ready = false;
    const link = document.createElement('link');
    link.rel = 'icon';
    link.id = 'pp-favicon';
    document.head.appendChild(link);
    const draw = (focused) => {
      if (!ready) return;
      ctx.clearRect(0, 0, 64, 64);
      ctx.drawImage(img, 4, 12, 56, 40);
      if (focused) {
        ctx.beginPath();
        ctx.fillStyle = '#FF6A1A';
        ctx.shadowColor = '#FF6A1A';
        ctx.shadowBlur = 8;
        ctx.arc(54, 14, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      link.href = canvas.toDataURL('image/png');
    };
    img.onload = () => { ready = true; draw(document.hasFocus()); };
    img.src = '/images/logo-pp.png';
    const onFocus = () => draw(true);
    const onBlur = () => draw(false);
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
      link.remove();
    };
  }, []);

  return (
    <>
      {pathname === '/' && <Preloader />}
      <Dust />
      <div className="grain" aria-hidden="true" />
      <div ref={cursorRef} className="cursor-dot" aria-hidden="true" />
      <div ref={lensRef} className="mask-lens" aria-hidden="true" />
      <canvas ref={trailRef} className="pointer-events-none fixed inset-0 z-[99]" aria-hidden="true" />

      {/* Route transition: flash then wipe */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[150] bg-[#EAF2FF] transition-opacity duration-[110ms] ${phase === 'flash' ? 'opacity-90' : 'opacity-0'}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[151] bg-black transition-opacity duration-300 ${phase === 'cover' ? 'opacity-100' : 'opacity-0'}`}
      />

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded">
        Skip to content
      </a>
      {children}
    </>
  );
}
