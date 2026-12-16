import { useEffect, useRef, useState } from "react";
import { SplitWords } from "../motion/primitives";

/* Sets document title/meta description per page (lightweight SEO). */
export function Seo({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} — Penny Perks` : "Penny Perks — Software for Indian restaurants and campuses";
    document.title = full;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (tag) tag.setAttribute("content", description);
    }
  }, [title, description]);
  return null;
}

/* Reveal-on-scroll; renders visible immediately for reduced-motion users. */
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Reveal({ children, className = "", as: Tag = "div", style, delay = 0, clip = false, dir }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion()) {
      el.classList.add("is-visible");
      return undefined;
    }
    // Manual rect check (not IntersectionObserver): a clip-path: inset(100%)
    // element reports intersectionRatio 0 forever, which would deadlock
    // clip reveals. Rect checks are immune to that.
    let raf = 0;
    let ticking = false;
    const check = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.88 && r.bottom > 0) {
        el.classList.add("is-visible");
        window.removeEventListener("scroll", onScroll, { passive: true });
        window.removeEventListener("resize", onScroll);
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; raf = requestAnimationFrame(check); }
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll, { passive: true });
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${clip ? "clip" : ""} ${dir === "left" || dir === "right" ? `reveal-dir-${dir}` : ""} ${className}`} style={{ ...style, transitionDelay: delay ? `${delay}s` : undefined }}>
      {children}
    </Tag>
  );
}

/**
 * Framed editorial photograph with a coordinated entrance: directional
 * clip-mask reveal, image scale settle (1.06 → 1), delayed badge/caption,
 * gentle hover zoom (CSS) and optional subtle scroll parallax (desktop
 * fine-pointer only). Self-observing via a manual rect check so masks on
 * ancestors cannot deadlock it; fully static for reduced-motion users.
 */
export function PhotoFigure({ src, alt, caption, badge, className = "", imgClassName = "aspect-[16/10]", direction = "up", parallax = 1, webpSrc, srcSet, sizes, tilt = false }) {
  const figRef = useRef(null);
  const innerRef = useRef(null);
  const frameRef = useRef(null);
  useEffect(() => {
    const fig = figRef.current;
    if (!fig) return undefined;
    if (prefersReducedMotion()) {
      fig.classList.add("is-visible");
      return undefined;
    }
    const amounts = [0, 10, 18];
    const finePointer = typeof window.matchMedia === "function" && window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const amt = finePointer ? (amounts[parallax] ?? 10) : 0;
    let raf = 0;
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = fig.getBoundingClientRect();
      if (!fig.classList.contains("is-visible") && r.top < window.innerHeight * 0.88 && r.bottom > 0) {
        fig.classList.add("is-visible");
      }
      if (amt && innerRef.current && r.bottom > 0 && r.top < window.innerHeight) {
        const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const y = Math.max(-1, Math.min(1, progress)) * -amt;
        innerRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.08)`;
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; raf = requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll, { passive: true });
      window.removeEventListener("resize", onScroll);
    };
  }, [parallax]);
  // Subtle pointer tilt on the frame only (desktop fine-pointer, direct DOM).
  const onTilt = (e) => {
    if (!tilt || prefersReducedMotion()) return;
    const el = frameRef.current;
    if (!el || !window.matchMedia?.("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg)`;
  };
  const resetTilt = () => {
    if (frameRef.current) frameRef.current.style.transform = "";
  };

  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? (sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px") : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`photo-img block w-full object-cover ${imgClassName}`}
    />
  );

  return (
    <figure ref={figRef} className={`photo-figure ${tilt ? "photo-tilt" : ""} ${className}`} data-dir={direction}>
      <div
        ref={frameRef}
        className="photo-frame relative overflow-hidden rounded-[22px]"
        style={{ border: "1px solid #63384E", background: "#35152F" }}
        onMouseMove={tilt ? onTilt : undefined}
        onMouseLeave={tilt ? resetTilt : undefined}
      >
        <div ref={innerRef} className="photo-parallax">
          {webpSrc ? (
            <picture style={{ display: "block" }}>
              <source srcSet={webpSrc} type="image/webp" />
              {img}
            </picture>
          ) : (
            img
          )}
        </div>
        {badge && (
          <span
            className="photo-badge absolute left-4 top-4 rounded-full px-3 py-1 text-[0.62rem] font-bold tracking-widest"
            style={{ background: "rgba(53, 21, 47,0.78)", color: "#C58B83", border: "1px solid rgba(197, 139, 131,0.55)", backdropFilter: "blur(6px)" }}
          >
            {badge}
          </span>
        )}
      </div>
      {caption && <figcaption className="photo-caption mt-3 text-xs leading-relaxed" style={{ color: "#C4A094" }}>{caption}</figcaption>}
    </figure>
  );
}

/* Animated count-up when visible; instant value for reduced motion. */
export function StatCounter({ value, suffix = "", label, footnote, tone = "dark" }) {
  const light = tone === "light";
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    let raf;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (t) => {
          const p = Math.min(1, (t - start) / 1200);
          setDisplay(Math.round(value * p));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <div ref={ref}>
      <div className="font-mono text-5xl font-bold" style={{ color: light ? "#A85D55" : "#D58A80" }}>
        {display}
        {suffix}
      </div>
      <p className="mt-2 text-base" style={{ color: light ? "#35152F" : "#F7F0E8" }}>{label}</p>
      <div
        aria-hidden="true"
        style={{
          height: 3, width: 64, marginTop: 12, borderRadius: 999,
          background: "linear-gradient(90deg,#D58A80,#C58B83)", transformOrigin: "left",
          boxShadow: "0 0 14px rgba(213, 138, 128,0.45)",
          transform: `scaleX(${value ? Math.min(1, display / value) : 1})`,
        }}
      />
      {footnote && <p className="mt-2 text-xs" style={{ color: light ? "#6E4A54" : "#C4A094" }}>{footnote}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, serifLead }) {
  return (
    <section className="spotlight px-5 pt-36 pb-16 md:pt-44">
      <div className="mx-auto max-w-7xl">
        {serifLead && (
          <p className="font-serif italic text-2xl md:text-3xl" style={{ color: "#C58B83" }}>{serifLead}</p>
        )}
        <h1 className="font-display font-black leading-[0.95] tracking-tight mt-2" style={{ fontSize: "clamp(2.6rem, 6vw, 4.6rem)" }}>
          <SplitWords text={title} />
        </h1>
        {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
        {lead && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "#C4A094" }}>{lead}</p>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, serifLead }) {
  return (
    <div className="mb-10">
      {serifLead && <p className="font-serif italic text-xl md:text-2xl" style={{ color: "#C58B83" }}>{serifLead}</p>}
      <h2 className="font-display font-black tracking-tight mt-1" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", lineHeight: 1.05 }}>
        {typeof title === "string" ? <SplitWords text={title} /> : title}
      </h2>
      {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
    </div>
  );
}
