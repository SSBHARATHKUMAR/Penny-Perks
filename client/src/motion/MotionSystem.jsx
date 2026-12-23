/**
 * Kinetic add-on layer. Mounted once from App. Every effect is opt-in through
 * existing class names or data attributes and only writes transform-like
 * properties (transform / translate / rotate / scale / CSS vars), so layout,
 * copy, colours and the existing animation system stay untouched.
 *
 * Rules followed here:
 * - one shared frame loop (GSAP's ticker, already used by ScrollTrigger)
 * - no layout reads inside the loop (element scans + rects happen outside it)
 * - springs only from the three shared presets
 * - off-screen elements are skipped (IntersectionObserver)
 * - reduced motion: the whole layer is a no-op (progress line only)
 * - touch devices: pointer-only effects are skipped
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import {
  clamp,
  createPerfMonitor,
  createSpring,
  decayPointer,
  motion,
  resetScrollOrigin,
  trackPointer,
  trackScroll,
} from "./physics";

const TAU = Math.PI * 2;

function mod(n, m) {
  return ((n % m) + m) % m;
}

export default function MotionSystem() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const progressEl = document.querySelector(".scroll-progress-bar");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      motion.reduced = true;
      const onScroll = () => {
        if (!progressEl) return;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progressEl.style.transform = `scaleX(${Math.min(1, window.scrollY / max).toFixed(4)})`;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    motion.reduced = false;
    motion.coarse = !window.matchMedia("(pointer: fine)").matches;
    // Legal pages keep only the existing entrance fade + link underline.
    const legalOnly = ["/privacy", "/terms", "/refunds"].includes(location.pathname);

    const disposers = [];
    const listen = (target, type, fn, opts) => {
      if (!target) return;
      target.addEventListener(type, fn, opts);
      disposers.push(() => target.removeEventListener(type, fn, opts));
    };

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const refreshMetrics = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    };
    listen(window, "resize", refreshMetrics, { passive: true });
    const metricsTimer = setInterval(refreshMetrics, 1500);
    disposers.push(() => clearInterval(metricsTimer));
    resetScrollOrigin(window.scrollY);

    /* ---------------- pointer input (document level) ---------------- */
    let pendingPointer = null;
    listen(window, "pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      pendingPointer = { x: e.clientX, y: e.clientY };
    }, { passive: true });
    listen(document, "pointerdown", (e) => {
      const field = e.target?.closest?.(".field-input, .field-select, .field-textarea");
      if (!field) return;
      const r = field.getBoundingClientRect();
      field.style.setProperty("--fx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    }, { passive: true });

    /* ---------------- live registry (pages are lazy-loaded) ---------------- */
    const seen = new WeakSet();
    const entries = new Map(); // el -> { visible }
    let io = null;
    const mark = (el) => {
      if (!io) {
        io = new IntersectionObserver((list) => {
          for (const entry of list) {
            const state = entries.get(entry.target);
            if (state) state.visible = entry.isIntersecting;
          }
        }, { rootMargin: "120px 0px" });
        disposers.push(() => io.disconnect());
      }
      if (!entries.has(el)) entries.set(el, { visible: true });
      io.observe(el);
    };
    const visible = (el) => entries.get(el)?.visible !== false;

    let skews = [];
    let floats = [];
    let drifts = [];
    let sways = [];
    let magnetic = [];
    let tilts = [];
    let marquees = [];
    const nav = { links: [], rects: new Map() };
    const footerWave = { chars: [], rects: [], spring: createSpring("gentle"), target: -100 };

    const registerMagnetic = (el) => {
      const m = { el, sx: createSpring("snappy"), sy: createSpring("snappy"), scale: createSpring("snappy", 1), tx: 0, ty: 0, rect: null, hover: false };
      const enter = () => {
        m.rect = el.getBoundingClientRect();
        m.hover = true;
        el.classList.add("btn-kinetic");
      };
      const move = (e) => {
        if (!m.rect) return;
        const cx = m.rect.left + m.rect.width / 2;
        const cy = m.rect.top + m.rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = dist < 90 ? (1 - dist / 90) * 10 : 0;
        m.tx = (dx / dist) * pull;
        m.ty = (dy / dist) * pull;
        el.style.setProperty("--mx", `${e.clientX - m.rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - m.rect.top}px`);
      };
      const leave = () => {
        m.hover = false;
        m.tx = 0;
        m.ty = 0;
        m.rect = null;
      };
      const release = () => m.scale.reset(1.045);
      listen(el, "pointerenter", enter, { passive: true });
      listen(el, "pointermove", move, { passive: true });
      listen(el, "pointerleave", leave, { passive: true });
      listen(el, "pointerup", release, { passive: true });
      magnetic.push(m);
    };

    const registerTilt = (el) => {
      const t = { el, rx: createSpring("snappy"), ry: createSpring("snappy"), tx: 0, ty: 0, mx: 50, my: 50, rect: null, hover: false };
      const enter = () => {
        t.rect = el.getBoundingClientRect();
        t.hover = true;
        el.classList.add("card-kinetic");
      };
      const move = (e) => {
        if (!t.rect) return;
        const px = (e.clientX - t.rect.left) / t.rect.width;
        const py = (e.clientY - t.rect.top) / t.rect.height;
        t.tx = -(py - 0.5) * 12;
        t.ty = (px - 0.5) * 12;
        t.mx = px * 100;
        t.my = py * 100;
      };
      const leave = () => {
        t.hover = false;
        t.tx = 0;
        t.ty = 0;
        t.rect = null;
      };
      listen(el, "pointerenter", enter, { passive: true });
      listen(el, "pointermove", move, { passive: true });
      listen(el, "pointerleave", leave, { passive: true });
      tilts.push(t);
    };

    const registerNav = (el) => {
      nav.links.push(el);
    };
    cacheNav();

    function cacheNav() {
      nav.rects.clear();
      for (const el of nav.links) nav.rects.set(el, el.getBoundingClientRect());
    }

    let fwBound = false;
    const bindFooterWave = () => {
      if (fwBound) return;
      const word = document.querySelector(".footer-wordmark");
      if (!word) return;
      fwBound = true;
      const enter = () => {
        footerWave.rects = footerWave.chars.map((c) => c.el.getBoundingClientRect());
      };
      const move = (e) => {
        let nearest = 0;
        let best = Infinity;
        footerWave.rects.forEach((r, i) => {
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          if (d < best) { best = d; nearest = i; }
        });
        footerWave.target = nearest;
      };
      const leave = () => {
        footerWave.target = -100;
      };
      listen(word, "pointerenter", enter, { passive: true });
      listen(word, "pointermove", move, { passive: true });
      listen(word, "pointerleave", leave, { passive: true });
    };

    const measureMarquees = () => marquees.forEach((m) => { m.half = Math.max(1, m.el.scrollWidth / 2); });

    const scan = () => {
      if (legalOnly) {
        cacheNav();
        return;
      }
      skews = skews.filter((s) => s.el.isConnected);
      floats = floats.filter((f) => f.el.isConnected);
      drifts = drifts.filter((d) => d.el.isConnected);
      sways = sways.filter((s) => s.el.isConnected);
      magnetic = magnetic.filter((m) => m.el.isConnected);
      tilts = tilts.filter((t) => t.el.isConnected);
      marquees = marquees.filter((m) => m.el.isConnected);
      nav.links = nav.links.filter((el) => el.isConnected);
      footerWave.chars = footerWave.chars.filter((c) => c.el.isConnected);

      const take = (selector, cap, list, make) => {
        const found = [...document.querySelectorAll(selector)].slice(0, cap);
        for (const el of found) {
          if (seen.has(el)) continue;
          seen.add(el);
          const item = make(el, list.length);
          if (item) list.push(item);
        }
      };

      take("h1.hero-title, h1.type-display, h2.type-section, h2.type-display", 40, skews, (el) => {
        mark(el);
        return { el, skew: createSpring("gentle"), stretch: createSpring("gentle") };
      });
      take(".hero-mock, .hero-deco, .pos-panel-kot, .pos-panel-terminal, .lms-panel, .lms-book", 24, floats, (el, i) => {
        mark(el);
        return { el, phase: i * 1.63, amp: 5 + (i % 3) * 1.6, rate: 0.16 + (i % 4) * 0.035, lag: createSpring("gentle") };
      });
      take(".hero-aurora", 3, drifts, (el) => {
        mark(el);
        return { el, sx: createSpring("gentle"), sy: createSpring("gentle") };
      });
      take(".footer-wordmark", 2, sways, (el) => {
        mark(el);
        return { el, spring: createSpring("gentle") };
      });
      take(".kinetic-marquee-track", 4, marquees, (el) => ({ el, offset: 0, half: el.scrollWidth / 2 || 1 }));

      // pointer-only registries need their listeners attached exactly once
      if (!motion.coarse) {
        for (const el of document.querySelectorAll(".btn-primary, .btn-dark, .btn-gradient")) {
          if (magnetic.some((m) => m.el === el) || el.dataset.kineticBound) continue;
          el.dataset.kineticBound = "1";
          registerMagnetic(el);
        }
        for (const el of document.querySelectorAll(".card")) {
          if (tilts.some((t) => t.el === el) || el.dataset.kineticBound) continue;
          el.dataset.kineticBound = "1";
          registerTilt(el);
        }
        for (const el of document.querySelectorAll("header nav a")) {
          if (!nav.links.includes(el)) registerNav(el);
        }
      }
      for (const el of document.querySelectorAll(".footer-wordmark [data-fw-char]")) {
        if (!footerWave.chars.some((c) => c.el === el)) {
          footerWave.chars.push({ el, spring: createSpring("gentle"), index: footerWave.chars.length });
        }
      }
      bindFooterWave();
      measureMarquees();
      cacheNav();
    };

    scan();
    const rescans = [setTimeout(scan, 400), setTimeout(scan, 1400), setTimeout(scan, 3000)];
    const rescanTimer = setInterval(scan, 2500);
    disposers.push(() => {
      rescans.forEach(clearTimeout);
      clearInterval(rescanTimer);
    });

    /* nav proximity weight */
    if (!motion.coarse) {
      listen(window, "resize", cacheNav, { passive: true });
      listen(window, "pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        for (const el of nav.links) {
          const r = nav.rects.get(el);
          if (!r) continue;
          const dist = e.clientY < 120
            ? Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
            : 999;
          const w = 600 + Math.round((1 - clamp(dist / 130, 0, 1)) * 160);
          el.style.fontVariationSettings = w > 604 ? `"wght" ${w}` : "";
        }
      }, { passive: true });
    }

    /* progress bar */
    const progress = progressEl;
    const progressSpring = createSpring("snappy");

    /* ---------------- frame loop ---------------- */
    const perf = createPerfMonitor(() => {
      document.documentElement.setAttribute("data-motion-quality", "reduced");
    });

    const tick = (_time, deltaTime) => {
      const dt = Math.min(0.05, Math.max(0.001, deltaTime / 1000));
      trackScroll(window.scrollY, dt);
      if (pendingPointer) {
        trackPointer(pendingPointer.x, pendingPointer.y, dt);
        pendingPointer = null;
      } else {
        decayPointer(dt);
      }
      perf(dt);
      const q = motion.quality;

      if (progress) {
        const p = clamp(window.scrollY / maxScroll, 0, 1);
        progress.style.transform = `scaleX(${progressSpring.step(p, dt).toFixed(4)})`;
      }

      for (const s of skews) {
        if (!visible(s.el)) continue;
        const target = clamp(motion.scrollVelocity / 2400, -1, 1) * -3 * q;
        const v = s.skew.step(target, dt);
        const st = s.stretch.step(1 + Math.min(1, Math.abs(motion.scrollVelocity) / 2200) * 0.04 * q, dt);
        if (Math.abs(v) > 0.004 || Math.abs(st - 1) > 0.0004) {
          s.el.style.transform = `skewY(${v.toFixed(3)}deg) scaleY(${st.toFixed(4)})`;
        } else if (s.el.style.transform) {
          s.el.style.transform = "";
        }
      }

      for (const f of floats) {
        if (!visible(f.el)) continue;
        f.phase += dt * f.rate * TAU;
        const lag = f.lag.step(clamp(-motion.scrollVelocity * 0.0022, -7, 7), dt);
        f.el.style.translate = `${(Math.sin(f.phase * 0.62) * f.amp * 0.5 * q).toFixed(2)}px ${(Math.sin(f.phase) * f.amp * q + lag).toFixed(2)}px`;
      }

      for (const d of drifts) {
        if (!visible(d.el)) continue;
        const x = d.sx.step(((motion.pointerX / vw) - 0.5) * -22 * q, dt);
        const y = d.sy.step(((motion.pointerY / vh) - 0.5) * -14 * q, dt);
        d.el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      }

      for (const s of sways) {
        if (!visible(s.el)) continue;
        s.el.style.rotate = `${s.spring.step(clamp(motion.scrollVelocity / 2600, -1, 1) * 1.8 * q, dt).toFixed(2)}deg`;
      }

      for (const m of magnetic) {
        const x = m.sx.step(m.tx, dt);
        const y = m.sy.step(m.ty, dt);
        if (Math.abs(x) > 0.02 || Math.abs(y) > 0.02) m.el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
        else if (m.el.style.translate) m.el.style.translate = "";
        const sc = m.scale.step(1, dt);
        if (Math.abs(sc - 1) > 0.0015) m.el.style.scale = sc.toFixed(4);
        else if (m.el.style.scale) m.el.style.scale = "";
        m.el.style.setProperty("--light-o", m.hover ? "1" : "0");
      }

      for (const t of tilts) {
        const rx = t.rx.step(t.tx, dt);
        const ry = t.ry.step(t.ty, dt);
        if (Math.abs(rx) > 0.02 || Math.abs(ry) > 0.02 || t.hover) {
          t.el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${t.hover ? -4 : 0}px)`;
          t.el.style.setProperty("--spec-x", `${t.mx.toFixed(1)}%`);
          t.el.style.setProperty("--spec-y", `${t.my.toFixed(1)}%`);
          t.el.style.setProperty("--spec-o", t.hover ? "1" : "0");
        } else if (t.el.style.transform) {
          t.el.style.transform = "";
          t.el.style.setProperty("--spec-o", "0");
        }
      }

      const center = footerWave.spring.step(footerWave.target, dt);
      for (const c of footerWave.chars) {
        const lift = Math.exp(-Math.pow((c.index - center) / 2.2, 2)) * 9 * q;
        const v = c.spring.step(lift, dt);
        if (v > 0.02) c.el.style.translate = `0 ${(-v).toFixed(2)}px`;
        else if (c.el.style.translate) c.el.style.translate = "";
      }

      for (const m of marquees) {
        m.offset += (34 + motion.scrollVelocity * 0.22) * dt;
        m.el.style.transform = `translate3d(${(-mod(m.offset, m.half)).toFixed(2)}px, 0, 0)`;
      }
    };

    gsap.ticker.add(tick);
    disposers.push(() => gsap.ticker.remove(tick));

    return () => {
      for (const dispose of disposers) dispose();
      motion.scrollVelocity = 0;
      motion.scrollSpeed = 0;
      motion.pointerSpeed = 0;
    };
  }, [location.pathname]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span className="scroll-progress-bar" />
    </div>
  );
}
