import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordReveal } from "./Kinetic";
import { subscribeScrollFrame } from "../motion/hooks";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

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
export function Reveal({ children, className = "", as: Tag = "div", style, delay = 0, clip = false, dir }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced) {
      el.classList.add("is-visible");
      return undefined;
    }
    if (el.classList.contains("is-visible")) return undefined;
    // Shared rAF-throttled rect check (one scroll listener for every Reveal).
    // Manual rect checks stay immune to clip-path: inset(100%) elements
    // deadlocking IntersectionObserver.
    const unsubscribe = subscribeScrollFrame(() => {
      const r = el.getBoundingClientRect();
      // Reveal on entry — or when already scrolled past (fast jump / anchor
      // scrolls must never leave content stuck in its offset, invisible state).
      if ((r.top < window.innerHeight * 0.88 && r.bottom > 0) || r.bottom < 0) {
        el.classList.add("is-visible");
        unsubscribe();
      }
    });
    return unsubscribe;
  }, [reduced]);
  return (
    <Tag
      ref={ref}
      className={`reveal ${clip ? "clip" : ""} ${dir === "left" || dir === "right" ? `reveal-dir-${dir}` : ""} ${className}`}
      style={{ ...style, transitionDelay: delay ? `${delay}s` : undefined }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Editorial Section Bridge — animated diagonal transition             */
/* A sharp asymmetrical diagonal cut between the outgoing section      */
/* colour (wrapper) and the incoming section colour (surface wedge).   */
/* On entrance the wedge is revealed through a diagonal clip-path      */
/* mask: the collapsed wedge along the bottom edge opens so the        */
/* diagonal edge travels across the viewport and settles. The next     */
/* section's own Reveal content then staggers in beneath it.           */
/* Default (no-JS / reduced motion): the finished diagonal, static.    */
/* ------------------------------------------------------------------ */
export function SectionBridge({ from = "#050505", to = "#F5F5F2", flip = false, height, className = "" }) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const surfaceRef = useRef(null);

  // Arm the collapsed wedge before first paint (motion users only), so
  // the finished diagonal never flashes before the reveal.
  useLayoutEffect(() => {
    if (reduced) return;
    surfaceRef.current?.classList.add("bridge-pre");
  }, [reduced]);

  useEffect(() => {
    const root = rootRef.current;
    const surface = surfaceRef.current;
    if (!root || !surface || reduced || !surface.classList.contains("bridge-pre")) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      surface.classList.add("is-visible");
      return undefined;
    }
    // Observe the wrapper, not the surface: the collapsed clip-path makes
    // the surface's own intersection area zero, so it would never fire.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          surface.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div
      ref={rootRef}
      className={`section-bridge ${flip ? "is-flip" : ""} ${className}`}
      aria-hidden="true"
      style={{ background: from, ...(height ? { height } : {}) }}
    >
      <div ref={surfaceRef} className="section-bridge-surface" style={{ background: to }} />
    </div>
  );
}

/**
 * Framed editorial photograph with a coordinated entrance: directional
 * clip-mask reveal, image scale settle (1.06 → 1), delayed badge/caption,
 * gentle hover zoom (CSS) and subtle scroll-linked movement (desktop
 * fine-pointer only). `pattern` differentiates the movement language:
 *   parallax (default) — vertical drift + gentle scale
 *   drift              — slight horizontal + vertical drift
 *   zoom               — vertical drift + deeper slow scale
 * Self-observing through the shared scroll ticker; fully static for
 * reduced-motion users and touch screens.
 */
export function PhotoFigure({
  src,
  alt,
  caption,
  badge,
  className = "",
  imgClassName = "aspect-[16/10]",
  direction = "up",
  parallax = 1,
  pattern = "parallax",
  objectPosition,
  webpSrc,
  srcSet,
  sizes,
  tilt = false,
  loading = "lazy",
}) {
  const figRef = useRef(null);
  const innerRef = useRef(null);
  const frameRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const fig = figRef.current;
    if (!fig) return undefined;
    if (reduced) {
      fig.classList.add("is-visible");
      if (innerRef.current) innerRef.current.style.transform = "";
      return undefined;
    }
    const amounts = [0, 10, 18];
    const finePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const baseAmt = finePointer ? (amounts[parallax] ?? 10) : 0;
    const patterns = {
      parallax: { amp: baseAmt, x: 0, zoom: 0.02 },
      drift: { amp: baseAmt * 0.6, x: 12, zoom: 0.025 },
      zoom: { amp: baseAmt * 0.55, x: 0, zoom: 0.05 },
      mask: { amp: baseAmt * 0.7, x: 0, zoom: 0.015 },
    };
    const spec = patterns[pattern] || patterns.parallax;
    const unsubscribe = subscribeScrollFrame(() => {
      const r = fig.getBoundingClientRect();
      if (!fig.classList.contains("is-visible") && r.top < window.innerHeight * 0.88 && r.bottom > 0) {
        fig.classList.add("is-visible");
      }
      if (spec.amp && innerRef.current && r.bottom > 0 && r.top < window.innerHeight) {
        const raw = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const progress = Math.max(-1, Math.min(1, raw));
        const y = -progress * spec.amp;
        const x = progress * spec.x;
        const scale = 1.045 + (1 - Math.abs(progress)) * spec.zoom;
        innerRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    });
    return () => {
      unsubscribe();
      if (innerRef.current) innerRef.current.style.transform = "";
    };
  }, [parallax, pattern, reduced]);
  // Subtle pointer tilt on the frame only (desktop fine-pointer, direct DOM).
  const onTilt = (e) => {
    if (!tilt || reduced) return;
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

  const imgStyle = objectPosition ? { objectPosition } : undefined;
  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px" : undefined}
      alt={alt}
      loading={loading}
      decoding="async"
      className={`photo-img block w-full object-cover ${imgClassName}`}
      style={imgStyle}
    />
  );

  return (
    <figure
      ref={figRef}
      className={`photo-figure ${tilt ? "photo-tilt" : ""} ${className}`}
      data-dir={direction}
      data-pattern={pattern}
    >
      <div
        ref={frameRef}
        className="photo-frame relative overflow-hidden rounded-[22px]"
        style={{ border: "1px solid #303030", background: "#050505" }}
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
        <span className="photo-sheen" aria-hidden="true" />
        {badge && (
          <span
            className="photo-badge absolute left-4 top-4 rounded-full px-3 py-1"
            style={{
              background: "rgba(5, 5, 5,0.78)",
              color: "#D4D4D4",
              border: "1px solid rgba(212, 212, 212,0.55)",
              backdropFilter: "blur(6px)",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="photo-caption mt-3" style={{ color: "#A3A3A3" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Masked image transition                                             */
/* Two related images in one editorial frame; vertical scroll wipes    */
/* the second image across the first with a clip-path mask while the   */
/* base image settles its scale. Reduced motion shows a static frame.  */
/* ------------------------------------------------------------------ */
export function MaskedImageSwap({
  src,
  webpSrc,
  srcSet,
  sizes,
  alt,
  revealSrc,
  revealWebpSrc,
  revealSrcSet,
  revealSizes,
  revealAlt,
  caption,
  badge = "ILLUSTRATIVE PREVIEW",
  className = "",
  imgClassName = "aspect-[21/9]",
  objectPosition = "50% 30%",
}) {
  const figRef = useRef(null);
  const overlayRef = useRef(null);
  const baseRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const fig = figRef.current;
    const overlay = overlayRef.current;
    if (!fig || !overlay) return undefined;
    if (reduced) {
      fig.classList.add("is-visible");
      overlay.style.clipPath = "inset(0 0 0 0)";
      return undefined;
    }
    let io;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fig.classList.add("is-visible");
            io.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      io.observe(fig);
    } else {
      fig.classList.add("is-visible");
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlay,
        { clipPath: "inset(0 0 0 100%)" },
        {
          clipPath: "inset(0 0 0 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: fig,
            start: "top 82%",
            end: "bottom 38%",
            scrub: 0.65,
          },
        }
      );
      if (baseRef.current) {
        gsap.fromTo(
          baseRef.current,
          { scale: 1.08 },
          {
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: fig,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, fig);
    return () => {
      io?.disconnect();
      ctx.revert();
    };
  }, [reduced]);

  const baseImg = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes || "(max-width: 768px) 100vw, 1200px" : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="block h-full w-full object-cover"
      style={{ objectPosition }}
    />
  );
  const revealImg = (
    <img
      src={revealSrc}
      srcSet={revealSrcSet}
      sizes={revealSrcSet ? revealSizes || "(max-width: 768px) 100vw, 1200px" : undefined}
      alt={revealAlt}
      loading="lazy"
      decoding="async"
      className="block h-full w-full object-cover"
      style={{ objectPosition }}
    />
  );

  return (
    <figure ref={figRef} className={`mask-swap-figure photo-figure ${className}`} data-pattern="mask">
      <div
        className={`mask-swap-frame relative overflow-hidden rounded-[22px] ${imgClassName}`}
        style={{ border: "1px solid #303030", background: "#050505" }}
      >
        <div ref={baseRef} className="mask-swap-base">
          {webpSrc ? (
            <picture style={{ display: "block", height: "100%" }}>
              <source srcSet={webpSrc} type="image/webp" />
              {baseImg}
            </picture>
          ) : (
            baseImg
          )}
        </div>
        <div ref={overlayRef} className="mask-swap-overlay" style={{ clipPath: "inset(0 0 0 100%)" }}>
          {revealWebpSrc ? (
            <picture style={{ display: "block", height: "100%" }}>
              <source srcSet={revealWebpSrc} type="image/webp" />
              {revealImg}
            </picture>
          ) : (
            revealImg
          )}
        </div>
        <span className="photo-sheen" aria-hidden="true" />
        {badge && (
          <span
            className="photo-badge absolute left-4 top-4 z-10 rounded-full px-3 py-1"
            style={{
              background: "rgba(5, 5, 5,0.78)",
              color: "#D4D4D4",
              border: "1px solid rgba(212, 212, 212,0.55)",
              backdropFilter: "blur(6px)",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="photo-caption mt-3" style={{ color: "#A3A3A3" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* Animated count-up when visible; instant value for reduced motion. */
export function StatCounter({ value, suffix = "", label, footnote, tone = "dark" }) {
  const light = tone === "light";
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(() =>
    reduced || typeof IntersectionObserver === "undefined" ? value : 0
  );
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return undefined;
    }
    let raf;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return;
        started = true;
        io.disconnect();
        const start = performance.now();
        const step = (t) => {
          const p = Math.min(1, (t - start) / 1200);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(value * eased));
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
  }, [value, reduced]);
  return (
    <div ref={ref}>
      <div
        className="type-numeric font-bold"
        style={{ color: light ? "#050505" : "#F5F5F2", fontSize: "clamp(2.5rem, 3.6vw, 3.1rem)", lineHeight: 1 }}
      >
        {display}
        {suffix}
      </div>
      <p className="mt-2 text-base leading-snug" style={{ color: light ? "#050505" : "#F5F5F2", fontWeight: 500 }}>
        {label}
      </p>
      <div
        aria-hidden="true"
        style={{
          height: 3,
          width: 64,
          marginTop: 12,
          borderRadius: 999,
          background: light
            ? "linear-gradient(90deg,#050505,#737373)"
            : "linear-gradient(90deg,#F5F5F2,#737373)",
          transformOrigin: "left",
          boxShadow: light
            ? "0 0 14px rgba(5, 5, 5, 0.22)"
            : "0 0 14px rgba(212, 212, 212, 0.45)",
          transform: `scaleX(${value ? Math.min(1, display / value) : 1})`,
        }}
      />
      {footnote && (
        <p className="mt-2 text-xs leading-relaxed" style={{ color: light ? "#525252" : "#A3A3A3" }}>
          {footnote}
        </p>
      )}
    </div>
  );
}

/* The existing Penny Perks company mark — same transparent logo asset
   the navbar and intro overlay use (/images/logo-pp). Height scales
   via CSS; width stays auto so proportions are never distorted. */
export function BrandMark({ className = "" }) {
  return (
    <picture className={`brand-mark inline-flex shrink-0 items-center ${className}`} aria-hidden="true">
      <source srcSet="/images/logo-pp.webp" type="image/webp" />
      <img
        src="/images/logo-pp.png"
        alt=""
        width={41}
        height={38}
        decoding="async"
        style={{ height: "clamp(42px, 6vw, 56px)", width: "auto", display: "block" }}
      />
    </picture>
  );
}

/**
 * Animated company-logo entrance for page heroes (used on POS).
 * Choreography, once on mount: mark scales/fades in → wordmark reveals
 * left-to-right through a clip mask → one restrained rose-gold sweep
 * crosses the wordmark → everything settles. The asset is a raster
 * logo, so there is no stroke-draw; reduced-motion users (and no-JS)
 * get the finished logo immediately.
 */
export function AnimatedBrandLogo({ className = "" }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      role="img"
      aria-label="Penny Perks"
      className={`brand-logo-entrance ${className}`}
      style={{ marginBottom: "1.6rem" }}
    >
      <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "flex-end", gap: "0.85rem" }}>
        <motion.span
          style={{ display: "inline-flex", transformOrigin: "50% 60%", willChange: "transform, opacity" }}
          initial={reduced ? false : { opacity: 0, scale: 0.78, y: 8, rotate: -7 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <BrandMark />
        </motion.span>
        <span className="brand-wordmark-mask">
          <motion.span
            className="font-display font-bold brand-wordmark"
            style={{ display: "inline-block", fontSize: "clamp(1.45rem, 3.4vw, 2rem)", letterSpacing: "-0.02em", lineHeight: 1, color: "#F5F5F2", willChange: "clip-path, transform" }}
            initial={reduced ? false : { clipPath: "inset(0 100% 0 0)", x: -12 }}
            animate={{ clipPath: "inset(0 0% 0 0)", x: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.76, 0, 0.24, 1] }}
          >
            Penny<span style={{ color: "#D4D4D4" }}> Perks</span>
          </motion.span>
          <motion.span
            className="brand-underline"
            initial={reduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="brand-sweep" aria-hidden="true" />
        </span>
      </span>
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, serifLead, brand = false, titleDelay = 0, light = false }) {
  const reduced = usePrefersReducedMotion();
  return (
    <section
      className={`page-hero spotlight px-5 pt-36 pb-16 md:pt-44 ${light ? "page-hero-light" : ""}`}
      style={light ? { background: "var(--grad-soft)", color: "#050505" } : undefined}
    >
      <div className="relative mx-auto max-w-7xl">
        {brand && <AnimatedBrandLogo />}
        {serifLead && (
          <p className="type-editorial" style={{ color: light ? "#303030" : "#D4D4D4" }}>
            {serifLead}
          </p>
        )}
        <h1
          className="type-display mt-2.5"
          style={{ color: light ? "#050505" : undefined }}
        >
          <WordReveal text={title} delay={titleDelay} />
        </h1>
        {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
        {lead && (
          brand ? (
            <motion.p
              className="type-lead mt-5 max-w-2xl"
              style={{ color: light ? "#525252" : "#D4D4D4" }}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: titleDelay + 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {lead}
            </motion.p>
          ) : (
            <p className="type-lead mt-5 max-w-2xl" style={{ color: light ? "#525252" : "#D4D4D4" }}>
              {lead}
            </p>
          )
        )}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, serifLead }) {
  return (
    <div className="mb-10">
      {serifLead && (
        <p className="type-editorial" style={{ color: "var(--serif-lead-color, #D4D4D4)" }}>
          {serifLead}
        </p>
      )}
      <h2 className="type-section mt-1">
        {typeof title === "string" ? <WordReveal text={title} /> : title}
      </h2>
      {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
    </div>
  );
}
