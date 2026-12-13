import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/** Global reduced-motion preference (listens for OS changes). */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

export const isFinePointer = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(pointer: fine)").matches;

/**
 * Word-by-word masked reveal. The full phrase stays available to
 * assistive tech via aria-label; inner spans are aria-hidden.
 */
export function SplitWords({ text, className = "", delay = 0, once = true }) {
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef(null);
  // Observe the wrapper (not the translated words — overflow clipping
  // would keep their intersection ratio at 0 and they'd never fire).
  const inView = useInView(wrapRef, { once, amount: 0.4 });
  const words = String(text).split(" ");
  return (
    <span ref={wrapRef} className={className} aria-label={text} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.08em", marginBottom: "-0.08em", marginRight: i < words.length - 1 ? "0.28em" : 0 }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform" }}
            initial={reduced ? { y: 0, opacity: 1 } : { y: "115%", opacity: 0 }}
            animate={inView || reduced ? { y: 0, opacity: 1 } : { y: "115%", opacity: 0 }}
            transition={{ duration: 0.7, delay: delay + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Magnetic hover wrapper — desktop fine-pointer only, never on touch. */
export function Magnetic({ children, strength = 3, className = "" }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  const onMove = (e) => {
    const el = ref.current;
    if (!el || reduced || !isFinePointer()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / r.width;
    const y = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ display: "inline-block", transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1)", willChange: "transform" }}
    >
      {children}
    </div>
  );
}

/** Subtle 3D tilt wrapper for cards (fine-pointer only). */
export function Tilt({ children, max = 3, className = "" }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  const onMove = (e) => {
    const el = ref.current;
    if (!el || reduced || !isFinePointer()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -max;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * max;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      className={`spotlight-wrap ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)", transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {children}
    </div>
  );
}

/** Animated success check (SVG stroke draw) + pop. */
export function AnimatedCheck({ size = 72 }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return (
      <div aria-hidden="true" className="mx-auto flex items-center justify-center rounded-full" style={{ width: size, height: size, background: "#FF7138", color: "#14100c", fontSize: size * 0.5, fontWeight: 900 }}>
        ✓
      </div>
    );
  }
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className="mx-auto"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <motion.circle
        cx="36" cy="36" r="32"
        stroke="#FF7138" strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.path
        d="M22 37.5 L32 47 L50 27"
        stroke="#FF7138" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
      />
    </motion.svg>
  );
}

/** Loading skeleton block with shimmer (disabled shimmer for reduced motion via CSS). */
export function Skeleton({ className = "", style }) {
  return <div className={`skeleton ${className}`} style={style} aria-hidden="true" />;
}
