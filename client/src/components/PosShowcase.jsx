import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../motion/primitives";

/**
 * Animated Penny Perks POS presentation (illustrative preview of real
 * features): waiter order arrives → KOT ticket prints → bill total
 * counts up → chart bars grow. Loops gently; static for reduced motion.
 */
export default function PosShowcase() {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const q = (s) => root.querySelectorAll(s);
    if (reduced) {
      gsap.set(q(".ps-order, .ps-kot, .ps-bar, .ps-label"), { clearProps: "all", opacity: 1, y: 0, scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      const total = { v: 0 };
      const totalEl = root.querySelector(".ps-total");
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.6, defaults: { ease: "power2.out" } });
      tl.fromTo(q(".ps-order"), { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.16 })
        .fromTo(q(".ps-bar"), { scaleY: 0.08 }, { scaleY: 1, duration: 0.7, stagger: 0.09, transformOrigin: "bottom" }, "-=0.2")
        .fromTo(
          q(".ps-kot"),
          { y: -26, opacity: 0, rotateX: 24 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.55, ease: "power2.out" },
          "-=0.15"
        )
        .to(total, {
          v: 336, duration: 0.9, ease: "power2.out",
          onUpdate: () => { if (totalEl) totalEl.textContent = `₹${Math.round(total.v)}`; },
        }, "-=0.2")
        .fromTo(q(".ps-label"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.16 }, "-=0.4")
        .to({}, { duration: 1.6 });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  const orders = [
    ["Masala Dosa", "Table 4 · Waiter app", "₹120"],
    ["Filter Coffee ×2", "Table 4 · Waiter app", "₹80"],
    ["Idly (2 pc)", "Counter", "₹60"],
    ["Parcel — Pongal", "Swiggy order", "₹90"],
  ];
  const bars = [38, 55, 44, 70, 62, 88, 76];

  return (
    <div ref={rootRef} className="relative" data-cursor="VIEW">
      {/* Laptop-like POS frame */}
      <div className="mock-shell shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid #262626" }}>
          <span className="font-display font-bold">Penny Perks POS</span>
          <span className="badge badge-brand">Offline · Live</span>
        </div>

        <div className="grid gap-0 sm:grid-cols-[1.35fr_1fr]">
          {/* Orders column */}
          <div className="p-4" style={{ borderRight: "1px solid #1f1f1f" }}>
            <p className="eyebrow mb-3" style={{ fontSize: "0.62rem" }}>Orders coming in</p>
            <div className="space-y-2">
              {orders.map(([n, s, p]) => (
                <div key={n} className="ps-order flex items-center justify-between rounded-xl px-3 py-2" style={{ background: "#171717", border: "1px solid #262626" }}>
                  <div>
                    <p className="text-sm font-semibold">{n}</p>
                    <p className="text-xs" style={{ color: "#A3A09A" }}>{s}</p>
                  </div>
                  <span className="font-mono text-sm">{p}</span>
                </div>
              ))}
            </div>
            {/* Sales chart */}
            <p className="eyebrow mt-5 mb-2" style={{ fontSize: "0.62rem" }}>Today&apos;s sales</p>
            <div className="flex h-20 items-end gap-2" aria-hidden="true">
              {bars.map((h, i) => (
                <div key={i} className="ps-bar flex-1 rounded-t-md" style={{ height: `${h}%`, background: i === bars.length - 2 ? "#FF6A1A" : "#3d3d3d" }} />
              ))}
            </div>
          </div>

          {/* Bill + KOT column */}
          <div className="p-4 space-y-3">
            <div className="rounded-xl p-3 font-mono text-sm" style={{ background: "#171717", border: "1px solid #262626" }}>
              <div className="flex justify-between"><span style={{ color: "#A3A09A" }}>Subtotal</span><span>₹320</span></div>
              <div className="flex justify-between"><span style={{ color: "#A3A09A" }}>GST (5%)</span><span>₹16</span></div>
              <div className="flex justify-between font-bold text-base pt-1 mt-1" style={{ borderTop: "1px dashed #333" }}>
                <span>Total</span><span className="ps-total" style={{ color: "#FF8A4A" }}>₹336</span>
              </div>
            </div>
            <div className="ps-kot rounded-xl p-3" style={{ background: "#F5F3EE", color: "#141414", transformOrigin: "top" }}>
              <p className="font-mono text-xs font-bold tracking-widest">KOT · TABLE 4</p>
              <p className="font-mono text-sm mt-1">1× Masala Dosa</p>
              <p className="font-mono text-sm">2× Filter Coffee</p>
              <p className="font-mono text-xs mt-2" style={{ color: "#666" }}>→ printed in kitchen</p>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "#A3A09A" }}>
              GST-ready reports at close. Delivery orders sit in the same screen.
            </p>
          </div>
        </div>
      </div>

      {/* Waiter phone beside the counter screen */}
      <div
        className="ps-order absolute -bottom-8 -right-2 sm:right-6 w-40 rounded-3xl p-3 shadow-2xl"
        style={{ background: "#101010", border: "1px solid #333", transform: "rotate(-3deg)" }}
        aria-hidden="true"
      >
        <p className="font-display font-bold text-sm">Waiter app</p>
        <p className="text-xs mt-1" style={{ color: "#A3A09A" }}>Table 4 · 2 items sent</p>
        <p className="font-mono text-sm mt-2" style={{ color: "#FF8A4A" }}>Order → kitchen ✓</p>
      </div>

      {/* Feature labels (appear sequentially in the loop) */}
      <span className="ps-label badge badge-brand absolute -top-4 -left-2 sm:left-6" style={{ background: "#0E0E0E" }}>Works offline</span>
      <span className="ps-label badge badge-brand absolute top-1/3 -right-2 sm:right-4" style={{ background: "#0E0E0E" }}>KOT auto-print</span>
      <span className="ps-label badge badge-brand absolute -bottom-4 left-8" style={{ background: "#0E0E0E" }}>GST reports</span>

      <p className="mt-16 text-xs" style={{ color: "#A3A09A" }}>
        Illustrative preview of Penny Perks POS features — offline billing on your PC, waiter phone orders,
        automatic KOTs, Swiggy/Zomato in one screen, GST-ready reports.
      </p>
    </div>
  );
}
