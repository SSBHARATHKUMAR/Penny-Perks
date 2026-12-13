import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion, isFinePointer } from "./primitives";

/**
 * Trailing cursor ring with contextual labels (VIEW / DRAG / OPEN).
 * The native pointer is never hidden; this is a pure accent layer,
 * disabled entirely on touch devices and for reduced motion.
 */
export default function Cursor() {
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [label, setLabel] = useState("");
  const [hot, setHot] = useState(false);
  const reduced = usePrefersReducedMotion();
  const enabled = !reduced && typeof window !== "undefined" && isFinePointer();

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;
    let raf = 0;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let x = tx, y = ty;
    let visible = false;

    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!visible) { visible = true; ring.style.opacity = "1"; x = tx; y = ty; }
      const target = e.target?.closest?.("[data-cursor], a, button, summary, input, select, textarea, label, [role='button']");
      const custom = e.target?.closest?.("[data-cursor]")?.getAttribute("data-cursor") || "";
      setLabel(custom);
      setHot(Boolean(target));
    };
    let rot = 0;
    const loop = () => {
      const px = x;
      // Slightly elastic follow: overshoot easing via velocity smoothing.
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      const vx = x - px;
      const targetRot = Math.max(-24, Math.min(24, vx * 2.2));
      rot += (targetRot - rot) * 0.12;
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot.toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = label ? 76 : hot ? 52 : 34;
  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="cursor-ring"
      style={{
        width: size,
        height: size,
        opacity: 0,
        borderColor: label ? "#FF6A1A" : "rgba(255,106,26,0.55)",
        background: label ? "rgba(255,106,26,0.92)" : "rgba(255,106,26,0.06)",
      }}
    >
      {!label && (
        <span
          aria-hidden="true"
          style={{
            width: 5, height: 5, borderRadius: 9999, background: "#FF6A1A",
            boxShadow: "0 0 10px rgba(255,106,26,0.9)",
            transition: "opacity 0.15s ease",
          }}
        />
      )}
      <span
        ref={labelRef}
        style={{
          opacity: label ? 1 : 0,
          color: "#14100c",
          fontFamily: "var(--font-mono)",
          fontSize: "0.62rem",
          fontWeight: 700,
          letterSpacing: "0.12em",
          transition: "opacity 0.15s ease",
        }}
      >
        {label}
      </span>
    </div>
  );
}
