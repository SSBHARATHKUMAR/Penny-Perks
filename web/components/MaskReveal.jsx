'use client';

import { useEffect, useRef } from 'react';

/**
 * Line-mask headline reveal: each line sits in an overflow-hidden mask and
 * rises from translateY(112%) to 0 with expo.out, a 70ms stagger and a brief
 * orange highlight sweep. Content is fully visible without JS or with
 * reduced motion, and a 1.5s safety timer reveals everything regardless.
 *
 * lines: array of React nodes, one per visual line.
 */
export default function MaskReveal({
  as: Tag = 'div',
  lines = [],
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 70,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lineEls = Array.from(el.querySelectorAll('.mask-line'));
    if (!lineEls.length) return;

    let reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { /* ignore */ }

    const show = () => lineEls.forEach((l) => l.classList.add('is-revealed'));
    if (reduced) { show(); return; }

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        show();
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    const safety = setTimeout(show, 1500);
    return () => { clearTimeout(safety); io.disconnect(); };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={`mask-line ${lineClassName}`}
          style={{ '--mask-delay': `${delay + i * stagger}ms` }}
        >
          <span className="mask-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
