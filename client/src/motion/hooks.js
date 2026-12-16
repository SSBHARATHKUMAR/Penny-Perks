import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./primitives";

/* ------------------------------------------------------------------ */
/* Shared scroll-frame registry                                        */
/* One passive scroll/resize listener + one rAF for every scroll-      */
/* linked component, instead of one pair per element.                  */
/* ------------------------------------------------------------------ */

const frameCallbacks = new Set();
let frameTicking = false;
let frameRaf = 0;

function runFrameCallbacks() {
  frameTicking = false;
  frameCallbacks.forEach((fn) => {
    try {
      fn();
    } catch {
      /* keep the other subscribers alive */
    }
  });
}

function requestFrame() {
  if (frameTicking) return;
  frameTicking = true;
  frameRaf = requestAnimationFrame(runFrameCallbacks);
}

function startFrameLoop() {
  if (typeof window === "undefined") return;
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame);
}

function stopFrameLoop() {
  if (typeof window === "undefined") return;
  window.removeEventListener("scroll", requestFrame);
  window.removeEventListener("resize", requestFrame);
  cancelAnimationFrame(frameRaf);
  frameTicking = false;
}

/**
 * Subscribe a callback to a shared, rAF-throttled scroll/resize tick.
 * The callback fires once immediately and then at most once per frame
 * while scrolling. Returns an unsubscribe function.
 */
export function subscribeScrollFrame(callback) {
  if (typeof window === "undefined") return () => {};
  if (frameCallbacks.size === 0) startFrameLoop();
  frameCallbacks.add(callback);
  requestFrame();
  return () => {
    frameCallbacks.delete(callback);
    if (frameCallbacks.size === 0) stopFrameLoop();
  };
}

/** React helper around subscribeScrollFrame (callback identity is kept fresh). */
export function useScrollTick(callback, enabled = true) {
  const cbRef = useRef(callback);
  cbRef.current = callback;
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return undefined;
    return subscribeScrollFrame(() => cbRef.current());
  }, [enabled]);
}

/**
 * Scroll-linked parallax: translates the element by
 * (distance from viewport centre) * speed. rAF-throttled through the
 * shared ticker, disabled for reduced motion. Cleanup is automatic.
 */
export function useParallax(speed = 0.12) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const unsubscribe = subscribeScrollFrame(() => {
      const r = el.getBoundingClientRect();
      const centre = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-centre * speed).toFixed(1)}px, 0)`;
    });
    return () => {
      unsubscribe();
      el.style.transform = "";
    };
  }, [reduced, speed]);
  return ref;
}
