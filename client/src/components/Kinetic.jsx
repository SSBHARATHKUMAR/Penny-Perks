import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];

/**
 * Line-mask reveal: each line rises from behind an overflow clip,
 * staggered. The parent heading should carry an aria-label — this
 * component's text is decorative (aria-hidden).
 */
export function MaskedLines({ lines, className = "", style, delay = 0 }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  return (
    <span ref={ref} className={className} style={{ display: "block", ...style }} aria-hidden="true">
      {lines.map((line, i) => (
        <span
          key={i}
          style={{ display: "block", overflow: "hidden", paddingBottom: "0.09em", marginBottom: "-0.09em" }}
        >
          <motion.span
            style={{ display: "block", willChange: "transform" }}
            initial={reduced ? { y: 0 } : { y: "112%" }}
            animate={inView || reduced ? { y: 0 } : { y: "112%" }}
            transition={{ duration: 0.95, delay: delay + i * 0.13, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Character-by-character masked reveal for short headings.
 * Words stay intact (whitespace-nowrap) so wrapping is natural;
 * the parent heading should carry an aria-label.
 */
export function SplitChars({ text, className = "", style, delay = 0 }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const words = String(text).split(" ");
  let charIndex = 0;
  return (
    <span ref={ref} className={className} style={style} aria-hidden="true">
      {words.map((word, wi) => (
        <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
          {[...word].map((ch, ci) => {
            const idx = charIndex++;
            return (
              <span
                key={ci}
                style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.08em", marginBottom: "-0.08em" }}
              >
                <motion.span
                  style={{ display: "inline-block", willChange: "transform" }}
                  initial={reduced ? { y: 0, opacity: 1 } : { y: "118%", opacity: 0 }}
                  animate={inView || reduced ? { y: 0, opacity: 1 } : { y: "118%", opacity: 0 }}
                  transition={{ duration: 0.65, delay: delay + idx * 0.028, ease: EASE }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/**
 * Oversized outlined background word that drifts sideways while its
 * section scrolls through (GSAP scrub, transform only). Decorative:
 * aria-hidden, non-interactive, pointer-events none.
 */
export function ScrollWord({ children, className = "", tone = "light", style }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced || !ref.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { x: -56 },
        {
          x: 56,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );
    });
    return () => ctx.revert();
  }, [reduced]);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`scroll-word ${className}`}
      style={{
        WebkitTextStroke: `1px ${tone === "dark" ? "rgba(213, 138, 128, 0.30)" : "rgba(121, 59, 88, 0.20)"}`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
