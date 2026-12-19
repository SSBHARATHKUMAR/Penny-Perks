'use client';

import { useEffect, useRef } from 'react';

/**
 * Split-text reveal: words rise + fade in with a stagger when scrolled into view.
 * Text stays in the DOM as real words (no layout change).
 */
export default function SplitText({ children, className = '', as: Tag = 'span', delay = 0, stagger = 22 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.querySelectorAll('[data-word]').forEach((w) => {
        w.style.opacity = '1';
        w.style.transform = 'none';
        w.style.transition = 'none';
      });
      return;
    }
    const words = Array.from(el.querySelectorAll('[data-word]'));
    words.forEach((w, i) => {
      w.style.opacity = '0';
      w.style.transform = 'translateY(18px)';
      w.style.transition = `opacity .8s cubic-bezier(.16,1,.3,1) ${delay + i * stagger}ms, transform .8s cubic-bezier(.16,1,.3,1) ${delay + i * stagger}ms`;
    });
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        words.forEach((w) => {
          w.style.opacity = '1';
          w.style.transform = 'translateY(0)';
        });
        io.disconnect();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [children, delay, stagger]);

  const text = String(children ?? '');
  const words = text.split(/(\s+)/);

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) =>
        /^\s+$/.test(word) ? (
          <span key={i}> </span>
        ) : (
          <span key={i} data-word className="inline-block will-change-transform">
            {word}
          </span>
        )
      )}
    </Tag>
  );
}
