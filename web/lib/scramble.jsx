'use client';
import { useEffect, useRef, useState } from 'react';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01';

export function useScramble(target, { duration = 480, active = true } = {}) {
  const [text, setText] = useState(target);
  useEffect(() => {
    if (!active || typeof window === 'undefined') {
      setText(target);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(target);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(t * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (i < revealed || target[i] === ' ') out += target[i];
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setText(out);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, active]);
  return text;
}

export default function ScrambleText({ text, className = '', as: Tag = 'span', duration = 480 }) {  const [hover, setHover] = useState(false);
  const out = useScramble(text, { duration, active: hover });
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const enter = () => setHover(true);
    const leave = () => setHover(false);
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    return () => {
      el.removeEventListener('mouseenter', enter);
      el.removeEventListener('mouseleave', leave);
    };
  }, []);
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}

// Scrambles whenever the text changes (HUD values, stage labels).
export function ScrambleOnChange({ text, className = '', duration = 420 }) {
  const out = useScramble(text, { duration, active: true });
  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
