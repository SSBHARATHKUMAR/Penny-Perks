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

export function Reveal({ children, className = "", as: Tag = "div", style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && el.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </Tag>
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
      <div className="font-mono text-5xl font-bold" style={{ color: "#FF7138" }}>
        {display}
        {suffix}
      </div>
      <p className="mt-2 text-base" style={{ color: light ? "#17191E" : "#F5F3EE" }}>{label}</p>
      <div
        aria-hidden="true"
        style={{
          height: 3, width: 64, marginTop: 12, borderRadius: 999,
          background: "linear-gradient(90deg,#FF7138,#FFB18A)", transformOrigin: "left",
          boxShadow: "0 0 14px rgba(255,113,56,0.45)",
          transform: `scaleX(${value ? Math.min(1, display / value) : 1})`,
        }}
      />
      {footnote && <p className="mt-2 text-xs" style={{ color: light ? "#777982" : "#A3A09A" }}>{footnote}</p>}
    </div>
  );
}

/* Stylised POS interface illustration (not a product screenshot). */
export function PosMockup({ compact = false }) {
  const rows = [
    ["Masala Dosa", "₹120"],
    ["Filter Coffee", "₹40"],
    ["Idly (2 pc)", "₹60"],
    ["Pongal", "₹90"],
    ["Parcel charges", "₹10"],
  ];
  return (
    <div>
      <div className="mock-shell">
        <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid #262626" }}>
          <span className="font-display font-bold">Penny Perks POS</span>
          <span className="badge badge-brand">Offline · Live</span>
        </div>
        {!compact &&
          rows.map(([n, p]) => (
            <div className="mock-row" key={n}>
              <span>{n}</span>
              <span className="font-mono">{p}</span>
            </div>
          ))}
        <div className="px-4 py-3 space-y-1 text-sm">
          <div className="flex justify-between font-mono"><span>Subtotal</span><span>₹320</span></div>
          <div className="flex justify-between font-mono" style={{ color: "#A3A09A" }}><span>GST (5%)</span><span>₹16</span></div>
          <div className="flex justify-between font-mono font-bold text-base"><span>Total</span><span>₹336</span></div>
        </div>
        <div className="px-4 pb-4 flex gap-2">
          <span className="btn-primary" style={{ padding: "0.5rem 1rem", pointerEvents: "none" }}>Print bill + KOT</span>
          <span className="btn-ghost" style={{ padding: "0.5rem 1rem", pointerEvents: "none" }}>Waiter order</span>
        </div>
      </div>
      <p className="mt-2 text-xs" style={{ color: "#A3A09A" }}>
        Interface illustration. KOTs print to the kitchen automatically; Swiggy and Zomato orders arrive in one screen.
      </p>
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, serifLead }) {
  return (
    <section className="spotlight px-5 pt-36 pb-16 md:pt-44">
      <div className="mx-auto max-w-6xl">
        {serifLead && (
          <p className="font-serif italic text-2xl md:text-3xl" style={{ color: "#FFB18A" }}>{serifLead}</p>
        )}
        <h1 className="font-display font-black leading-[0.95] tracking-tight text-5xl md:text-7xl mt-2">
          <SplitWords text={title} />
        </h1>
        {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
        {lead && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "#A3A09A" }}>{lead}</p>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, serifLead }) {
  return (
    <div className="mb-10">
      {serifLead && <p className="font-serif italic text-xl md:text-2xl" style={{ color: "#FFB18A" }}>{serifLead}</p>}
      <h2 className="font-display font-black tracking-tight text-3xl md:text-5xl mt-1">{title}</h2>
      {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
    </div>
  );
}
