import { useEffect, useRef } from "react";
import { subscribeScrollFrame } from "../motion/hooks";
import { usePrefersReducedMotion } from "../motion/primitives";

/**
 * Scroll-scrubbed word highlight: each word fades from 25% to 100% opacity as
 * the paragraph travels through the viewport. Same copy, same classes, same
 * layout as the paragraph it replaces; only per-word opacity changes.
 */
export default function WordFill({ text, className = "", style, as: Tag = "p" }) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();
  const words = String(text).split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    const spans = [...el.querySelectorAll("[data-wf]")];
    if (!spans.length) return undefined;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // 0 when the paragraph enters at the bottom, 1 once it passes the middle.
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.85 + r.height * 0.35)));
      const count = progress * spans.length;
      spans.forEach((span, i) => {
        const local = Math.min(1, Math.max(0, count - i));
        span.style.opacity = (0.25 + local * 0.75).toFixed(3);
      });
    };
    return subscribeScrollFrame(update);
  }, [reduced]);

  if (reduced) {
    return <Tag className={className} style={style}>{text}</Tag>;
  }

  return (
    <Tag ref={ref} className={className} style={style}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} data-wf style={{ opacity: 1 }}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
