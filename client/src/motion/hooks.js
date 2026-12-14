import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./primitives";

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

