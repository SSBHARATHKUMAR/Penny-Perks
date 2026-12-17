import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePrefersReducedMotion } from "../motion/primitives";

const ENTRANCE = { duration: 0.65, ease: [0.22, 1, 0.36, 1] };

/**
 * Shared card entrance (Framer Motion, once-only) with a coordinated
 * stagger via `delay`. The inner .card element owns hover motion in CSS,
 * so entrance transforms never fight hover transforms.
 */
const DIRECTIONS = {
  up: { opacity: 0, y: 22 },
  left: { opacity: 0, x: -28 },
  right: { opacity: 0, x: 28 },
  scale: { opacity: 0, y: 12, scale: 0.96 },
};

export function Card({ children, className = "", style, delay = 0, staticCard = false, direction = "up" }) {
  const reduced = usePrefersReducedMotion();
  // Directional offsets would push full-width mobile cards 28px sideways
  // (horizontal overflow) — entrances go straight up on small screens.
  const smallScreen = typeof window !== "undefined" && window.innerWidth < 640;
  return (
    <motion.div
      className="h-full min-w-0"
      initial={reduced ? false : smallScreen ? DIRECTIONS.up : DIRECTIONS[direction] || DIRECTIONS.up}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...ENTRANCE, delay }}
    >
      <div className={`card h-full ${staticCard ? "card-static" : ""} ${className}`} style={style}>
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Product card: whole-card link with a pointer-parallax visual layer.
 * Parallax is direct-DOM (no React state per mousemove), fine-pointer
 * desktop only, max ~10px travel, smooth reset on leave.
 */
export function ProductCard({ to, badge, badgeBrand = true, title, titleAs: TitleTag = "h3", tagline, meta, cta, visual, delay = 0 }) {
  const reduced = usePrefersReducedMotion();
  const visualRef = useRef(null);
  const cardRef = useRef(null);
  const clipRef = useRef(null);

  // Clip-path reveal via IntersectionObserver (deterministic; no JS interpolation)
  useEffect(() => {
    const el = clipRef.current;
    if (!el) return undefined;
    if (reduced || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return undefined;
    }
    // Observe the unclipped parent: an element clipped 100% by its own
    // clip-path reports intersectionRatio 0 forever (would deadlock).
    const target = el.parentElement || el;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { el.classList.add("is-visible"); io.disconnect(); }
      }),
      { threshold: 0.25 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, [reduced]);

  const onMove = (e) => {
    if (reduced || !window.matchMedia?.("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const el = visualRef.current;
    // Layered parallax on the visual only…
    if (el) el.style.transform = `translate3d(${(x * 10).toFixed(1)}px, ${(y * 8).toFixed(1)}px, 0)`;
    // …plus a very restrained whole-card perspective (max ~2°), text stays put
    const card = cardRef.current;
    if (card) {
      card.style.transform = `perspective(1000px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg) translateY(-2px)`;
    }
  };
  const onLeave = () => {
    const el = visualRef.current;
    if (el) el.style.transform = "";
    const card = cardRef.current;
    if (card) card.style.transform = "";
  };

  return (
    <motion.div
      className="h-full min-w-0"
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...ENTRANCE, delay }}
    >
      <Link
        ref={cardRef}
        to={to}
        className="card card-accent group flex h-full min-w-0 flex-col p-8"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <span className={`badge self-start ${badgeBrand ? "badge-brand" : ""}`}>{badge}</span>
        <TitleTag className="font-display text-3xl font-black mt-4">{title}</TitleTag>
        <p className="card-tagline mt-2 text-lg" style={{ color: "#94A3B8" }}>{tagline}</p>
        {meta && (
          <p className="mt-3 font-mono text-sm" style={{ color: "#60A5FA" }}>{meta}</p>
        )}
        <div className="card-visual-scale relative mt-6 overflow-hidden rounded-2xl">
          <div className="card-visual-bg" aria-hidden="true" />
          <div ref={visualRef} className="card-visual relative">
            <div ref={clipRef} className="clip-reveal" style={{ transitionDelay: reduced ? undefined : `${delay + 0.15}s` }}>
              {visual}
            </div>
          </div>
        </div>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold" style={{ color: "#60A5FA" }}>
          {cta} <ArrowRight size={16} aria-hidden className="card-arrow" />
        </span>
      </Link>
    </motion.div>
  );
}
