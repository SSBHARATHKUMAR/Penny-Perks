import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/* Split-line reveal                                                   */
/* Each line rises from behind an overflow clip with its own delay.    */
/* The parent heading should carry an aria-label; inner text is        */
/* decorative (aria-hidden) so assistive tech reads one clean phrase.  */
/* ------------------------------------------------------------------ */
export function MaskedLines({
  lines,
  className = "",
  style,
  delay = 0,
  stagger = 0.13,
  duration = 0.95,
  once = true,
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.3 });
  const show = reduced || inView;
  return (
    <span ref={ref} className={className} style={{ display: "block", ...style }} aria-hidden="true">
      {lines.map((line, i) => (
        <span
          key={i}
          className="kinetic-line"
          style={{ display: "block", overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em" }}
        >
          <motion.span
            style={{ display: "block", willChange: "transform", transformOrigin: "left top" }}
            initial={reduced ? false : { y: "112%" }}
            animate={show ? { y: "0%" } : { y: "112%" }}
            transition={{ duration, delay: delay + i * stagger, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Word-by-word masked reveal                                          */
/* Full phrase stays available via aria-label; words rise one by one.  */
/* ------------------------------------------------------------------ */
export function WordReveal({
  text,
  children,
  className = "",
  style,
  delay = 0,
  stagger = 0.07,
  duration = 0.72,
  once = true,
  as: Tag = "span",
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.35 });
  const value = text ?? (typeof children === "string" ? children : "");
  const words = String(value).split(/\s+/).filter(Boolean);
  const show = reduced || inView;
  return (
    <Tag ref={ref} className={className} style={style} aria-label={value}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
            paddingBottom: "0.1em",
            marginBottom: "-0.1em",
            marginRight: i < words.length - 1 ? "0.26em" : 0,
          }}
        >
          <motion.span
            style={{ display: "inline-block", willChange: "transform" }}
            initial={reduced ? false : { y: "116%", opacity: 0 }}
            animate={show ? { y: 0, opacity: 1 } : { y: "116%", opacity: 0 }}
            transition={{ duration, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Character-by-character reveal for short phrases only.              */
/* Characters keep their natural inline spacing (nowrap words) and    */
/* enter with a slight y / x / rotate settle.                          */
/* ------------------------------------------------------------------ */
export function SplitChars({
  text,
  className = "",
  style,
  delay = 0,
  stagger = 0.026,
  duration = 0.68,
  once = true,
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const words = String(text).split(" ");
  const show = reduced || inView;
  let charIndex = 0;
  return (
    <span ref={ref} className={className} style={style} aria-hidden="true">
      {words.map((word, wi) => (
        <span
          key={wi}
          style={{
            display: "inline-block",
            whiteSpace: "nowrap",
            marginRight: wi < words.length - 1 ? "0.24em" : 0,
          }}
        >
          {[...word].map((ch, ci) => {
            const idx = charIndex++;
            const tilt = idx % 2 === 0 ? -5 : 5;
            const off = idx % 2 === 0 ? -2 : 2;
            return (
              <span
                key={ci}
                style={{
                  display: "inline-block",
                  overflow: "hidden",
                  verticalAlign: "bottom",
                  paddingBottom: "0.08em",
                  marginBottom: "-0.08em",
                }}
              >
                <motion.span
                  style={{ display: "inline-block", willChange: "transform", transformOrigin: "50% 100%" }}
                  initial={reduced ? false : { y: "116%", opacity: 0, rotate: tilt, x: off }}
                  animate={show ? { y: 0, opacity: 1, rotate: 0, x: 0 } : { y: "116%", opacity: 0, rotate: tilt, x: off }}
                  transition={{ duration, delay: delay + idx * stagger, ease: EASE }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Animated italic emphasis                                            */
/* Scales and fades in, then draws a rose-gold underline.              */
/* ------------------------------------------------------------------ */
export function ItalicEmphasis({
  children,
  className = "",
  style,
  delay = 0,
  tone = "rose",
  once = true,
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const visible = reduced || inView;
  const toneColor = tone === "dark" ? "#C5A46D" : tone === "light" ? "#8C6D3F" : undefined;
  return (
    <em
      ref={ref}
      className={`italic-emphasis ${visible ? "is-visible" : ""} ${className}`}
      style={{
        color: toneColor,
        "--ie-delay": `${delay}s`,
        ...style,
      }}
    >
      {children}
    </em>
  );
}

/* ------------------------------------------------------------------ */
/* Outlined decorative typography                                     */
/* Fades from transparent to a visible outline with a slight scale     */
/* and position settle, plus an optional slow scroll drift layer.      */
/* Purely decorative: aria-hidden + pointer-events none.               */
/* ------------------------------------------------------------------ */
export function OutlinedWord({
  children,
  className = "",
  style,
  tone = "dark",
  delay = 0,
  once = true,
  drift = true,
  driftDistance = 16,
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const driftRef = useRef(null);
  const inView = useInView(ref, { once, amount: 0.12 });
  const visible = reduced || inView;

  useEffect(() => {
    const el = driftRef.current;
    if (reduced || !drift || !el) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: driftDistance },
        {
          y: -driftDistance,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [reduced, drift, driftDistance]);

  const stroke = tone === "dark" ? "rgba(197, 164, 109, 0.36)" : "rgba(197, 164, 109, 0.22)";

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`outlined-word-wrap ${className}`}
      style={{ pointerEvents: "none", userSelect: "none", ...style }}
    >
      <motion.span
        className="outlined-word"
        style={{ display: "block", WebkitTextStroke: `1px ${stroke}` }}
        initial={reduced ? false : { opacity: 0, scale: 1.06, y: 16 }}
        animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 1.06, y: 16 }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        <span ref={driftRef} style={{ display: "block", willChange: "transform" }}>
          {children}
        </span>
      </motion.span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll-linked decorative text                                       */
/* Slow sideways drift + subtle letter-spacing expansion, scrubbed to  */
/* scroll. Fades its outline in as it approaches the viewport.         */
/* ------------------------------------------------------------------ */
export function ScrollWord({
  children,
  className = "",
  tone = "light",
  style,
  drift = 48,
  spacingFrom = "0.02em",
  spacingTo = "0.07em",
}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced) {
      el.classList.add("is-visible");
      return undefined;
    }
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      io.observe(el);
      var ioRef = io;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { x: -drift, letterSpacing: spacingFrom },
        {
          x: drift,
          letterSpacing: spacingTo,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
        }
      );
    });
    return () => {
      ioRef?.disconnect();
      ctx.revert();
    };
  }, [reduced, drift, spacingFrom, spacingTo]);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`scroll-word ${className}`}
      style={{
        WebkitTextStroke: `1px ${tone === "dark" ? "rgba(197, 164, 109, 0.30)" : "rgba(197, 164, 109, 0.20)"}`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/** Alias kept for callers that prefer the "ScrollText" name. */
export const ScrollText = ScrollWord;
