'use client';

import { useEffect, useRef } from 'react';

/** Subtle floating dust / embers, parallaxed by depth. One cheap 2D canvas. */
export default function Dust() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lite = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const count = lite ? 26 : reduced ? 34 : 70;
    const parts = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    for (let i = 0; i < count; i++) {
      const depth = 0.15 + Math.random() * 0.85;
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        depth,
        r: 0.4 + depth * 1.3,
        vy: -(0.06 + depth * 0.22),
        vx: (Math.random() - 0.5) * 0.08,
        a: 0.05 + depth * 0.22,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const onMouse = (e) => {
      mouse.tx = (e.clientX / w - 0.5) * 2;
      mouse.ty = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });
    window.addEventListener('resize', resize);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      const scroll = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const p of parts) {
        if (!reduced) {
          p.y += p.vy;
          p.x += p.vx + Math.sin(scroll * 0.001 + p.phase) * 0.04;
          if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
          if (p.x < -4) p.x = w + 4;
          if (p.x > w + 4) p.x = -4;
        }
        const px = p.x + mouse.x * 14 * p.depth;
        const py = p.y - (scroll * 0.02 * p.depth) % h + mouse.y * 10 * p.depth;
        ctx.beginPath();
        ctx.fillStyle = `rgba(200,220,255,${p.a})`;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[1] opacity-60"
      aria-hidden="true"
    />
  );
}
