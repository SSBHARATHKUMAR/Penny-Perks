'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';

const EngineCtx = createContext(null);
export const useEngine = () => useContext(EngineCtx);

/**
 * One shared WebGLRenderer + one fixed canvas for every Three.js scene.
 * Scenes register a view; each frame we scissor the viewport to the view's
 * section rect and let the scene render into it.
 */
export default function EngineProvider({ children }) {
  const canvasRef = useRef(null);
  const [engine, setEngine] = useState(null);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let renderer = null;
    const views = new Set();
    const state = { dpr: 1, maxDpr: 1, frameEMA: 16.7 };

    const init = async () => {
      const THREE = await import('three');
      if (disposed || !canvasRef.current) return;

      const lite =
        window.matchMedia('(pointer: coarse)').matches ||
        /Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
        (navigator.hardwareConcurrency || 8) <= 4 ||
        window.innerWidth < 480;

      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        antialias: false,
        alpha: true,
        stencil: false,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.setClearColor(0x000000, 0);
      renderer.autoClear = true;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      state.maxDpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75);
      state.dpr = state.maxDpr;
      renderer.setPixelRatio(state.dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      const onResize = () => {
        if (!renderer) return;
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      };
      window.addEventListener('resize', onResize);

      const api = {
        THREE,
        renderer,
        lite,
        views,
        get dpr() { return state.dpr; },
        register(view) {
          views.add(view);
          return () => views.delete(view);
        },
      };
      setEngine(api);

      let last = performance.now();
      let elapsed = 0;
      let lastAdjust = 0;

      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dtms = now - last;
        last = now;
        state.frameEMA = state.frameEMA * 0.9 + Math.min(80, dtms) * 0.1;

        if (now - lastAdjust > 800) {
          lastAdjust = now;
          if (state.frameEMA > 20 && state.dpr > 1) {
            state.dpr = Math.max(1, state.dpr - 0.25);
            renderer.setPixelRatio(state.dpr);
            renderer.setSize(window.innerWidth, window.innerHeight, false);
          } else if (state.frameEMA < 13 && state.dpr < state.maxDpr) {
            state.dpr = Math.min(state.maxDpr, state.dpr + 0.25);
            renderer.setPixelRatio(state.dpr);
            renderer.setSize(window.innerWidth, window.innerHeight, false);
          }
        }

        if (document.hidden) return;

        const dt = Math.min(0.05, dtms / 1000);
        elapsed += dt;
        const H = window.innerHeight;
        const W = window.innerWidth;

        renderer.setScissorTest(false);

        for (const view of views) {
          if (!view.visible || !view.render) continue;
          const r = view.element.getBoundingClientRect();
          if (r.bottom <= 0 || r.top >= H || r.width < 2 || r.height < 2) continue;
          const x = Math.max(0, r.left);
          const y = Math.max(0, H - r.bottom);
          const w = Math.min(W, r.width);
          const h = Math.min(H, r.height);
          renderer.setViewport(x, y, w, h);
          renderer.setScissor(x, y, w, h);
          renderer.setScissorTest(true);
          view.render({ dt, elapsed, width: w, height: h, dpr: state.dpr, lite, THREE, renderer });
        }
        renderer.setScissorTest(false);
      };
      raf = requestAnimationFrame(loop);

      engineCleanup = () => {
        window.removeEventListener('resize', onResize);
      };
    };

    let engineCleanup = null;
    init();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (engineCleanup) engineCleanup();
      if (renderer) {
        renderer.dispose();
        try { renderer.forceContextLoss(); } catch { /* ignore */ }
      }
      views.clear();
    };
  }, []);

  return (
    <EngineCtx.Provider value={engine}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 -z-10 h-[100dvh] w-full"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.55) 100%)' }}
      />
      {children}
    </EngineCtx.Provider>
  );
}

/**
 * Register a scene on the shared engine. `setup(engine, element)` may be async
 * and must return `{ render(ctx), dispose() }`. setup runs lazily, the first
 * time the scene gets near the viewport. `setup` must be referentially stable.
 */
export function useThreeScene(ref, setup) {
  const engine = useEngine();
  useEffect(() => {
    if (!engine || !ref.current) return;
    const el = ref.current;
    let disposed = false;
    let built = null;
    let unregister = () => {};
    let started = false;
    let io;

    const start = () => {
      if (started || disposed) return;
      started = true;
      Promise.resolve(setup(engine, el))
        .then((b) => {
          if (disposed || !b) return;
          built = b;
          unregister = engine.register({ element: el, visible: true, render: b.render });
        })
        .catch((err) => { console.error('scene setup failed', err); });
    };

    const schedule = () => {
      if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 2200 });
      else setTimeout(start, 160);
    };

    io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) schedule(); },
      { rootMargin: '300px 0px' }
    );
    io.observe(el);

    return () => {
      disposed = true;
      io.disconnect();
      unregister();
      if (built) built.dispose?.();
    };
  }, [engine, ref, setup]);
}
