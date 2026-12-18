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
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Animated success check (SVG stroke draw) + pop. */
export function AnimatedCheck({ size = 72 }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return (
      <div aria-hidden="true" className="mx-auto flex items-center justify-center rounded-full" style={{ width: size, height: size, background: "#3B82F6", color: "#080B12", fontSize: size * 0.5, fontWeight: 600 }}>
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
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.circle
        cx="36" cy="36" r="32"
        stroke="#3B82F6" strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.path
        d="M22 37.5 L32 47 L50 27"
        stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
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
