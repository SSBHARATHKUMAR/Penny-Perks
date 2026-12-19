'use client';
import { useEffect, useRef } from 'react';

export default function Reveal({ children, className = '', delay = 0, y = 40, as: Tag = 'div' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { el.classList.add('is-visible'); return; }
    el.style.transitionDelay = `${delay}s`;
    el.style.transform = `translateY(${y}px)`;
    let revealed = false;
    const show = () => {
      if (revealed) return;
      revealed = true;
      el.classList.add('is-visible');
      el.style.transform = 'translateY(0)';
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          show();
          io.unobserve(el);
        }
      });
    }, { threshold: 0.15 });
    io.observe(el);
    // Safety net: never leave content hidden if IO/JS is delayed.
    const safety = setTimeout(show, 1500);
    return () => { clearTimeout(safety); io.disconnect(); };
  }, [delay, y]);
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}
