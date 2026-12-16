import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bike, Check, Coffee, Croissant, FileBarChart, Printer, Receipt, Smartphone, Soup } from "lucide-react";
import { Reveal, SectionHeading } from "../components/ui";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { title: "The restaurant, connected.", detail: "Every table, the counter and the kitchen — presented as one calm, connected system." },
  { title: "Orders Start Here.", detail: "Waiters take orders from their phones — Masala Dosa, Filter Coffee, Pongal — straight from the table." },
  { title: "The Kitchen Always Knows.", detail: "The order appears on the kitchen display and moves from received, to preparing, to ready." },
  { title: "Billing Without the Bottlenecks.", detail: "The bill assembles itself on the terminal as the meal ends — GST-ready, with payment confirmed." },
  { title: "Every Order. Every Operation. One POS.", detail: "Delivery orders from Swiggy and Zomato join the same stream as counter and waiter orders." },
];

/* ---------------------------------- scene ---------------------------------- */

function Dish({ icon: Icon, name, price, highlight = false }) {
  return (
    <div
      className="pcs-dish flex items-center gap-2 rounded-xl px-1.5 py-1"
      style={highlight ? { background: "rgba(197, 164, 109,0.16)" } : undefined}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #FFFFFF 0%, #F6F3EC 55%, #F1E9DA 100%)",
          border: "1px solid #DED8CC",
          color: "#8C6D3F",
          boxShadow: "inset 0 -3px 6px rgba(120, 90, 45,0.18)",
        }}
        aria-hidden="true"
      >
        <Icon size={15} />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.72rem] font-bold leading-tight" style={{ color: "#080808" }}>{name}</span>
        <span className="block font-mono text-[0.68rem]" style={{ color: "#625D53" }}>{price}</span>
      </span>
    </div>
  );
}

/**
 * The connected restaurant scene (2.5D): pendant lights, table surface,
 * waiter phone, POS terminal (menu screen ↔ bill screen), kitchen
 * display and receipt printer — one environment, no floating cards.
 * `finalState` renders the completed composition (compact/mobile/static).
 */
export function PosCinematicScene({ compact = false, finalState = false }) {
  const statusStyle = (visible) => ({ opacity: finalState ? (visible ? 1 : 0) : undefined });
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg,#080808 0%,#080808 52%,#111111 100%)",
        borderRadius: compact ? 20 : 28,
      }}
      role="img"
      aria-label="Illustrative scene of a Penny Perks POS workflow: a waiter takes an order on a phone, it appears on the kitchen display, and the bill is generated on the POS terminal."
    >
      {/* Wall light wash + pendant lights */}
      <div className="absolute right-0 top-0 h-[42%] w-[55%] rounded-full" style={{ background: "radial-gradient(circle, rgba(214, 183, 125,0.14), transparent 65%)" }} aria-hidden="true" />
      {!compact && [18, 50, 82].map((left) => (
        <div key={left} className="pcs-light absolute top-0 flex flex-col items-center" style={{ left: `${left}%` }} aria-hidden="true">
          <span className="block w-px" style={{ height: compact ? 26 : 44, background: "linear-gradient(180deg,transparent,#4A4033)" }} />
          <span className="block" style={{ width: 26, height: 14, background: "#1B1B1B", clipPath: "polygon(50% 100%, 0 0, 100% 0)", borderRadius: 3 }} />
          <span className="pcs-bulb block h-2.5 w-2.5 rounded-full -mt-1" style={{ background: "#D6B77D", boxShadow: "0 0 18px 5px rgba(214, 183, 125,0.55)" }} />
        </div>
      ))}

      {/* Camera wrapper — GSAP moves this for zooms/pans */}
      <div className="pcs-camera absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {/* Table surface */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "42%",
            background: "linear-gradient(180deg,#222222 0%,#14110D 55%,#111111 100%)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
          aria-hidden="true"
        />
        <div className="pcs-sheen absolute bottom-[11%] left-[8%] right-[8%] h-10 rounded-[100%]" style={{ background: "radial-gradient(ellipse, rgba(214, 183, 125,0.10), transparent 70%)" }} aria-hidden="true" />

        {/* Table setting (foreground decor, bottom-left) */}
        {!compact && (
          <div className="absolute bottom-[5%] left-[4%] hidden sm:flex items-end gap-3" aria-hidden="true">
            <span className="block rounded-full" style={{ width: 74, height: 74, background: "radial-gradient(circle at 38% 32%, #FFFFFF, #F1E9DA 58%, #D6B77D 100%)", border: "1px solid #D6B77D", boxShadow: "0 10px 22px rgba(0,0,0,0.55), inset 0 -8px 14px rgba(120, 90, 45,0.22)" }} />
            <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: "radial-gradient(circle at 38% 32%, #FFFFFF, #F1E9DA 58%, #D6B77D 100%)", border: "1px solid #D6B77D", color: "#8C6D3F", boxShadow: "0 8px 18px rgba(0,0,0,0.5)" }}>
              <Coffee size={18} />
            </span>
          </div>
        )}

        {/* WAITER PHONE */}
        {!compact && (
          <div className="pcs-phone absolute bottom-[5%] left-[4%] w-[36%] max-w-[168px] sm:bottom-[13%] sm:left-[5%] sm:w-[27%]" style={{ filter: "drop-shadow(0 22px 28px rgba(0,0,0,0.55))" }}>
            <div className="rounded-[22px] border p-1.5" style={{ background: "#111111", borderColor: "#1B1B1B" }}>
              <div className="rounded-[17px] p-3" style={{ background: "#080808" }}>
                <p className="flex items-center gap-1.5 text-[0.62rem] font-bold tracking-widest" style={{ color: "#D6B77D" }}>
                  <Smartphone size={12} aria-hidden /> NEW ORDER · T4
                </p>
                <ul className="mt-2.5 hidden space-y-1.5 text-[0.72rem] min-[480px]:block">
                  <li className="pcs-order-item flex items-center gap-1.5">
                    <span className="pcs-check inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px]" style={{ background: "#C5A46D", color: "#080808" }} aria-hidden="true">✓</span>
                    Masala Dosa
                  </li>
                  <li className="pcs-order-item flex items-center gap-1.5">
                    <span className="pcs-check inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px]" style={{ background: "#C5A46D", color: "#080808" }} aria-hidden="true">✓</span>
                    Filter Coffee
                  </li>
                  <li className="pcs-order-item flex items-center gap-1.5">
                    <span className="pcs-check inline-flex h-4 w-4 items-center justify-center rounded-full text-[9px]" style={{ background: "#C5A46D", color: "#080808" }} aria-hidden="true">✓</span>
                    Pongal
                  </li>
                </ul>
                <div className="relative mt-3 h-6">
                  <span className="pcs-phone-cta absolute inset-0 inline-flex items-center justify-center rounded-full text-[0.62rem] font-bold whitespace-nowrap" style={{ background: "#C5A46D", color: "#FFFFFF", opacity: finalState ? 0 : undefined }}>Send order</span>
                  <span className="pcs-phone-sent absolute inset-0 inline-flex items-center justify-center gap-1 rounded-full text-[0.62rem] font-bold whitespace-nowrap" style={{ background: "rgba(197, 164, 109,0.18)", color: "#D6B77D", border: "1px solid rgba(197, 164, 109,0.5)", ...statusStyle(true) }}>
                    <Check size={12} strokeWidth={3} aria-hidden /> Order sent
                  </span>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-1.5 h-2.5 w-3/4 rounded-[100%]" style={{ background: "rgba(0,0,0,0.55)", filter: "blur(5px)" }} aria-hidden="true" />
          </div>
        )}

        {/* POS TERMINAL */}
        <div
          className={`pcs-terminal absolute z-10 ${compact ? "left-1/2 top-[10%] w-[76%] -translate-x-1/2 sm:w-[64%]" : "left-[8%] top-[7%] w-[84%] sm:left-[30%] sm:top-[14%] sm:w-[40%] max-w-[330px]"}`}
          style={{ filter: "drop-shadow(0 26px 34px rgba(0,0,0,0.6))" }}
        >
          <div className="rounded-[18px] border p-2" style={{ background: "#111111", borderColor: "#303030" }}>
            <div className="relative overflow-hidden rounded-[12px]" style={{ background: "#F6F3EC", aspectRatio: compact ? "4 / 3.3" : "4 / 3.35" }}>
              {/* Menu screen */}
              <div className="pcs-screen-menu absolute inset-0 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[0.72rem] font-black" style={{ color: "#080808" }}>Penny Perks POS</p>
                  <span className="hidden min-[480px]:inline-block rounded-full px-2 py-0.5 text-[0.58rem] font-bold" style={{ background: "#080808", color: "#F6F3EC" }}>Offline · Live</span>
                </div>
                <div className="mt-2.5 hidden gap-1.5 sm:flex" aria-hidden="true">
                  {["All", "Dosa", "Coffee", "Breakfast"].map((c, i) => (
                    <span key={c} className="rounded-full px-2 py-0.5 text-[0.6rem] font-bold" style={i === 0 ? { background: "#C5A46D", color: "#080808" } : { background: "#EDE4D2", color: "#625D53" }}>{c}</span>
                  ))}
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-1.5 min-[480px]:grid-cols-2">
                  <Dish icon={Croissant} name="Masala Dosa" price="₹120" highlight={finalState} />
                  <Dish icon={Coffee} name="Filter Coffee" price="₹40" />
                  <Dish icon={Soup} name="Pongal" price="₹90" />
                  <Dish icon={Croissant} name="Idly (2 pc)" price="₹60" />
                </div>
                <p className="mt-2 hidden min-[480px]:flex items-center gap-1.5 text-[0.62rem] font-semibold" style={{ color: "#625D53" }}>
                  <Bike size={11} style={{ color: "#8C6D3F" }} aria-hidden /> Swiggy · Zomato orders in one screen
                </p>
              </div>
              {/* Bill screen */}
              <div className="pcs-screen-bill absolute inset-0 p-3" style={{ background: "#F6F3EC", opacity: finalState ? 0 : undefined, visibility: finalState ? "hidden" : undefined }}>
                <p className="text-[0.72rem] font-black" style={{ color: "#080808" }}>Bill · Table 4</p>
                <div className="mt-3 space-y-2 text-[0.74rem]" style={{ color: "#080808" }}>
                  <p className="pcs-bill-line flex justify-between"><span>Masala Dosa</span><span className="font-mono">₹120</span></p>
                  <p className="pcs-bill-line flex justify-between"><span>Filter Coffee ×2</span><span className="font-mono">₹80</span></p>
                  <p className="pcs-bill-line flex justify-between"><span>Pongal</span><span className="font-mono">₹90</span></p>
                  <p className="pcs-bill-line flex justify-between" style={{ color: "#625D53" }}><span>GST (5%)</span><span className="font-mono">₹16</span></p>
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t pt-2.5" style={{ borderColor: "#DED8CC" }}>
                  <span className="text-[0.72rem] font-bold">Total</span>
                  <span className="pcs-total font-mono text-base font-bold" style={{ color: "#8C6D3F" }}>{finalState ? "₹336" : "₹0"}</span>
                </div>
                <p className="pcs-paid mt-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.66rem] font-bold" style={{ background: "rgba(197, 164, 109,0.14)", color: "#A8864E", ...statusStyle(true) }}>
                  <Check size={12} strokeWidth={3} aria-hidden /> Payment confirmed
                </p>
              </div>
            </div>
          </div>
          {/* Stand */}
          <div className="mx-auto" style={{ width: "38%", height: 22, background: "linear-gradient(180deg,#222222,#080808)", clipPath: "polygon(18% 0, 82% 0, 100% 100%, 0 100%)" }} aria-hidden="true" />
          <div className="mx-auto h-2 w-3/5 rounded-[100%]" style={{ background: "rgba(0,0,0,0.6)", filter: "blur(5px)" }} aria-hidden="true" />
        </div>

        {/* Receipt — sits on the counter beside the terminal, clear of screen text */}
        <div
          className="pcs-receipt absolute bottom-[5%] right-[4%] z-10 hidden w-[132px] rounded-b-lg p-2.5 pt-3 sm:block lg:w-[148px]"
          style={{ background: "#FFFFFF", color: "#080808", boxShadow: "0 12px 22px rgba(0,0,0,0.45)", opacity: finalState ? 1 : undefined }}
          aria-hidden="true"
        >
          <p className="flex items-center gap-1 text-[0.6rem] font-bold"><Receipt size={11} style={{ color: "#C5A46D" }} /> RECEIPT</p>
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-4/5 rounded" style={{ background: "#E0D5C0" }} />
            <div className="h-1.5 w-3/5 rounded" style={{ background: "#E0D5C0" }} />
            <div className="h-1.5 w-2/3 rounded" style={{ background: "#E0D5C0" }} />
          </div>
        </div>

        {/* KITCHEN DISPLAY */}
        {!compact && (
          <div className="pcs-kitchen absolute right-[2%] top-[2%] z-0 hidden w-[30%] max-w-[195px] sm:block" style={{ filter: "drop-shadow(0 18px 26px rgba(0,0,0,0.55))" }}>
            <div className="rounded-[14px] border p-1.5" style={{ background: "#111111", borderColor: "#1B1B1B" }}>
              <div className="rounded-[10px] p-3" style={{ background: "#111111" }}>
                <p className="flex items-center gap-1.5 text-[0.62rem] font-bold tracking-widest" style={{ color: "#D6B77D" }}>
                  <Printer size={12} aria-hidden /> KITCHEN · TABLE 4
                </p>
                <ul className="mt-2.5 space-y-1.5 font-mono text-[0.72rem]" aria-hidden="true">
                  <li>1× Masala Dosa</li>
                  <li>2× Filter Coffee</li>
                  <li>1× Pongal</li>
                </ul>
                <div className="relative mt-3 h-6 w-full max-w-[112px]">
                  <span className="pcs-kstatus absolute inset-0 inline-flex items-center justify-center rounded-full text-[0.66rem] font-bold" style={{ border: "1px solid #4A4033", color: "#F6F3EC", opacity: finalState ? 0 : undefined }}>Received</span>
                  <span className="pcs-kstatus pcs-k-prep absolute inset-0 inline-flex items-center justify-center rounded-full text-[0.66rem] font-bold" style={{ background: "rgba(197, 164, 109,0.14)", color: "#D6B77D", border: "1px solid rgba(197, 164, 109,0.55)", opacity: 0 }}>Preparing</span>
                  <span className="pcs-kstatus pcs-k-ready absolute inset-0 inline-flex items-center justify-center gap-1 rounded-full text-[0.68rem] font-bold" style={{ background: "#C5A46D", color: "#080808", opacity: finalState ? 1 : 0 }}>
                    <Check size={11} strokeWidth={3} aria-hidden /> Ready
                  </span>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-1.5 h-2 w-2/3 rounded-[100%]" style={{ background: "rgba(0,0,0,0.55)", filter: "blur(5px)" }} aria-hidden="true" />
          </div>
        )}

        {/* GST / reports chip (Chapter 4) */}
        {!compact && (
          <p className="pcs-report absolute bottom-[7%] left-[42%] hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.68rem] font-bold sm:inline-flex" style={{ background: "#1B1B1B", border: "1px solid #1B1B1B", color: "#F6F3EC" }} aria-hidden="true">
            <FileBarChart size={13} style={{ color: "#C5A46D" }} /> GST-ready reports
          </p>
        )}
      </div>

      {/* Closing headline (Chapter 5, animated scene only) */}
      {!compact && !finalState && (
        <div className="pcs-final pointer-events-none absolute inset-x-0 bottom-[3.5%] px-6 text-center" style={{ opacity: finalState ? 1 : 0 }}>
          <p className="font-display text-xl font-black tracking-tight md:text-3xl" style={{ color: "#F6F3EC" }}>
            Every Order. Every Operation. <span style={{ color: "#C5A46D" }}>One POS.</span>
          </p>
          <p className="mx-auto mt-1.5 max-w-lg text-xs md:text-sm" style={{ color: "#A6A29A" }}>
            From the first customer order to kitchen preparation and billing, Penny Perks keeps restaurant operations connected.
          </p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ pinned story ------------------------------ */

export default function PosCinematicStory() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return undefined;
      const ctx = gsap.context(() => {
        const q = (s) => section.querySelectorAll(s);
        const total = { v: 0 };
        const totalEl = q(".pcs-total")[0];
        gsap.set(q(".pcs-k-prep"), { opacity: 0 });
        gsap.set(q(".pcs-phone-sent"), { opacity: 0 });
        gsap.set(q(".pcs-receipt"), { opacity: 0, y: -24 });
        gsap.set(q(".pcs-report"), { opacity: 0, y: 14 });
        gsap.set(q(".pcs-screen-bill"), { opacity: 0 });
        gsap.set(q(".pcs-paid"), { opacity: 0, scale: 0.85 });
        gsap.set(q(".pcs-order-item .pcs-check"), { scale: 0 });
        gsap.set(q(".pcs-light, .pcs-bulb"), { opacity: 0.25 });
        // Single camera origin for the whole film — changing it per segment caused scale jumps.
        gsap.set(q(".pcs-camera"), { transformOrigin: "50% 55%" });
        gsap.set(q(".pcs-text"), { opacity: 0, y: 26 });
        gsap.set(q(".pcs-text")[0], { opacity: 1, y: 0 });
        if (totalEl) totalEl.textContent = "₹0";

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=260%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
              const idx = Math.min(4, Math.floor(self.progress * 5));
              if (idx !== activeRef.current) { activeRef.current = idx; setActive(idx); }
            },
          },
        });
        const textSwap = (from, to, at) => {
          tl.to(q(".pcs-text")[from], { opacity: 0, y: -20, duration: 0.35, ease: "power2.in" }, at)
            .fromTo(q(".pcs-text")[to], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.4 }, at + 0.12);
        };
        const cam = (vars, at) => tl.to(".pcs-camera", { ...vars, duration: 0.9, ease: "power2.inOut" }, at);

        // Scene 1 — environment warms up, terminal comes alive
        tl.to(q(".pcs-light, .pcs-bulb"), { opacity: 1, duration: 0.8, stagger: 0.1 }, 0)
          .fromTo(".pcs-terminal", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.1)
          .fromTo(".pcs-sheen", { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.9 }, 0.2);

        // Scene 2 — taking the order (camera drifts to the phone)
        textSwap(0, 1, 0.85);
        cam({ x: 64, y: 8, scale: 1.12 }, 0.9);
        tl.fromTo(".pcs-phone", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 }, 1.0)
          .to(q(".pcs-order-item .pcs-check"), { scale: 1, stagger: 0.16, duration: 0.3 }, 1.3)
          .fromTo(".pcs-phone-sent", { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.35 }, 1.95)
          .to(".pcs-phone-cta", { opacity: 0, duration: 0.25 }, 1.95);

        // Scene 3 — kitchen (camera pans right)
        textSwap(1, 2, 2.35);
        cam({ x: -128, y: -12, scale: 1.08 }, 2.4);
        tl.fromTo(".pcs-kitchen", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 }, 2.55)
          .to(q(".pcs-kstatus")[0], { opacity: 0, duration: 0.25 }, 3.05)
          .fromTo(".pcs-k-prep", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 3.05)
          .fromTo(".pcs-k-ready", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.3 }, 3.55)
          .to(".pcs-k-prep", { opacity: 0, duration: 0.2 }, 3.55);

        // Scene 4 — billing (camera returns to the terminal)
        textSwap(2, 3, 3.95);
        cam({ x: -24, y: 4, scale: 1.14 }, 4.0);
        tl.to(".pcs-screen-menu", { opacity: 0, duration: 0.3 }, 4.05)
          .fromTo(".pcs-screen-bill", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 4.4)
          .fromTo(".pcs-bill-line", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, stagger: 0.14, duration: 0.35, transformOrigin: "left" }, 4.35)
          .to(total, { v: 336, duration: 0.6, ease: "power2.out", onUpdate: () => { if (totalEl) totalEl.textContent = `₹${Math.round(total.v)}`; } }, 4.7)
          .to(".pcs-paid", { opacity: 1, scale: 1, duration: 0.35 }, 5.15)
          .to(".pcs-receipt", { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, 5.1)
          .to(".pcs-report", { opacity: 1, y: 0, duration: 0.4 }, 5.3);

        // Scene 5 — pull back: one connected restaurant
        textSwap(3, 4, 5.7);
        cam({ x: 0, y: -8, scale: 0.9 }, 5.75);
        tl.to(".pcs-receipt", { opacity: 0, y: 16, duration: 0.5 }, 5.8)
          .to(".pcs-phone", { y: -18, duration: 0.5 }, 5.8)
          .to(".pcs-report", { opacity: 0, y: 8, duration: 0.4 }, 5.85)
          .fromTo(".pcs-final", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55 }, 6.0)
          .to({}, { duration: 0.45 });
      }, section);
      return () => ctx.revert();
    });
    // Webfont swap can shift offsets after first paint — recalculate once loaded.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      mm.revert();
    };
  }, [reduced]);

  if (reduced) {
    return (
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="How Penny Perks POS works" />
          <div className="h-[420px]"><PosCinematicScene finalState /></div>
          <div className="mt-8 space-y-5">
            {CHAPTERS.map((c, i) => (
              <Reveal key={c.title}>
                <div className="card p-6">
                  <p className="font-mono text-xs" style={{ color: "#C5A46D" }}>CHAPTER 0{i + 1}</p>
                  <h3 className="font-display text-xl font-black mt-1.5">{c.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A6A29A" }}>{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Desktop pinned film */}
      <section ref={sectionRef} className="relative hidden min-[900px]:block">
        <div className="grid h-screen items-center px-5">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 min-[900px]:grid-cols-[2fr_3fr]">
            <div className="relative">
              <p className="eyebrow mb-4">Scroll the story</p>
              <div className="relative h-[300px]">
                {CHAPTERS.map((c, i) => (
                  <div key={c.title} className="pcs-text absolute inset-0 flex flex-col justify-center" style={{ opacity: i === 0 ? 1 : 0 }}>
                    <p className="font-mono text-sm" style={{ color: "#C5A46D" }}>CHAPTER 0{i + 1} / 05</p>
                    <h3 className="font-display text-3xl xl:text-4xl font-black tracking-tight mt-3">{c.title}</h3>
                    <p className="mt-4 leading-relaxed max-w-md" style={{ color: "#A6A29A" }}>{c.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 h-1 w-56 overflow-hidden rounded-full" style={{ background: "#303030" }} aria-hidden="true">
                <div ref={barRef} className="h-full w-full origin-left" style={{ background: "#C5A46D", transform: "scaleX(0)" }} />
              </div>
              <div className="mt-4 flex gap-2" aria-hidden="true">
                {CHAPTERS.map((c, i) => (
                  <span key={c.title} className="rounded-full transition-all duration-500" style={{ width: i === active ? 26 : 8, height: 8, background: i === active ? "#C5A46D" : "#4F493F" }} />
                ))}
              </div>
            </div>

            <div ref={stageRef} className="h-[560px] w-full">
              <PosCinematicScene />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / tablet stacked scenes */}
      <section className="px-5 py-20 min-[900px]:hidden">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="How Penny Perks POS works" />
          <Reveal>
            <div className="h-[420px]"><PosCinematicScene finalState /></div>
          </Reveal>
          <div className="mt-8 space-y-5">
            {CHAPTERS.map((c, i) => (
              <Reveal key={c.title}>
                <div className="card p-6">
                  <p className="font-mono text-xs" style={{ color: "#C5A46D" }}>CHAPTER 0{i + 1}</p>
                  <h3 className="font-display text-xl font-black mt-1.5">{c.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A6A29A" }}>{c.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-xs" style={{ color: "#A6A29A" }}>Illustrative walkthrough of supported Penny Perks POS capabilities.</p>
        </div>
      </section>
    </>
  );
}
