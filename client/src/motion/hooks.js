import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion, isFinePointer } from "./primitives";

/**
 * Scroll-linked parallax: translates the element by
 * (distance from viewport centre) * speed. rAF-throttled,
 * disabled for reduced motion. Cleanup is automatic.
 */
export function useParallax(speed = 0.12) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const centre = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translateY(${(-centre * speed).toFixed(1)}px)`;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; raf = requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.transform = "";
    };
  }, [reduced, speed]);
  return ref;
}

/** Page scroll progress 0..1 (drives the top progress bar / panels). */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; raf = requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return progress;
}

/**
 * Mouse spotlight: attach handlers to a container; the target element's
 * --mx/--my CSS vars follow the pointer (see .spotlight-wrap in CSS).
 * Fine-pointer desktop only.
 */
export function useSpotlight() {
  const reduced = usePrefersReducedMotion();
  const onMouseMove = (e) => {
    if (reduced || !isFinePointer()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return { onMouseMove };
}
