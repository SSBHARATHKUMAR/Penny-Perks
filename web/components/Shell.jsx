'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Curtain from './overlays/Curtain';
import RouteWedge from './overlays/RouteWedge';
import Spotlight from './overlays/Spotlight';
import BlendCursor from './overlays/BlendCursor';
import MeshBackground from './MeshBackground';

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

  // Lite mode for phones / coarse pointers: shorter overlay durations,
  // no cursor effects (handled in CSS/components), lower canvas DPR cap.
  useEffect(() => {
    const small = window.matchMedia('(max-width: 767px)');
    const coarse = window.matchMedia('(pointer: coarse)');
    const update = () => {
      document.documentElement.classList.toggle('lite', small.matches || coarse.matches);
    };
    update();
    small.addEventListener('change', update);
    coarse.addEventListener('change', update);
    return () => {
      small.removeEventListener('change', update);
      coarse.removeEventListener('change', update);
    };
  }, []);

  // Lenis smooth scroll, driven by GSAP's single ticker (lagSmoothing off).
  useEffect(() => {
    if (reduced || window.__ppNoLenis) return;
    if (window.matchMedia('(max-width: 767px)').matches || window.matchMedia('(pointer: coarse)').matches) return;
    let cancelled = false;
    let lenis = null;
    let gsapRef = null;
    let updateFn = null;

    (async () => {
      const [{ default: Lenis }, gsapMod] = await Promise.all([import('lenis'), import('gsap')]);
      if (cancelled) return;
      const gsap = gsapMod.gsap || gsapMod.default;
      gsapRef = gsap;
      gsap.ticker.lagSmoothing(0);
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.2,
      });
      window.__lenis = lenis;
      updateFn = (time) => {
        lenis.raf(time * 1000);
        window.__scrollVelocity = lenis.velocity || 0;
      };
      gsap.ticker.add(updateFn);
    })();

    return () => {
      cancelled = true;
      if (gsapRef && updateFn) gsapRef.ticker.remove(updateFn);
      if (lenis) lenis.destroy();
      window.__lenis = null;
    };
  }, [reduced]);

  // New route → top of page (Lenis aware).
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <>
      <MeshBackground />
      <Spotlight />
      <BlendCursor />
      <Curtain />
      <RouteWedge />
      <div className="grain" aria-hidden="true" />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded">
        Skip to content
      </a>
      {children}
    </>
  );
}
