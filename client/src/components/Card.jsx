import { useRef } from "react";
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
export function Card({ children, className = "", style, delay = 0, staticCard = false }) {
  const reduced = usePrefersReducedMotion();
  return (
    <motion.div
      className="h-full"
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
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

  const onMove = (e) => {
    const el = visualRef.current;
    if (!el || reduced || !window.matchMedia?.("(pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translate3d(${(x * 10).toFixed(1)}px, ${(y * 8).toFixed(1)}px, 0)`;
  };
  const onLeave = () => {
    const el = visualRef.current;
    if (el) el.style.transform = "";
  };

  return (
    <motion.div
      className="h-full"
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...ENTRANCE, delay }}
    >
      <Link
        to={to}
        className="card group flex h-full flex-col p-8"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <span className={`badge ${badgeBrand ? "badge-brand" : ""}`}>{badge}</span>
        <TitleTag className="font-display text-3xl font-black mt-4">{title}</TitleTag>
        <p className="mt-2 text-lg" style={{ color: "#8996A8" }}>{tagline}</p>
        {meta && (
          <p className="mt-3 font-mono text-sm" style={{ color: "#A99AFB" }}>{meta}</p>
        )}
        <div className="card-visual-scale mt-6 overflow-hidden rounded-2xl">
          <div ref={visualRef} className="card-visual">
            {visual}
          </div>
        </div>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold" style={{ color: "#A99AFB" }}>
          {cta} <ArrowRight size={16} aria-hidden className="card-arrow" />
        </span>
      </Link>
    </motion.div>
  );
}
