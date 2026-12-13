import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bike, Check, Coffee, Croissant, Printer, Receipt, Soup, Smartphone, UtensilsCrossed } from "lucide-react";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const PATHS = [
  "M14 20 C 18 30, 20 36, 24 44",   // menu → waiter
  "M24 44 C 40 30, 62 22, 84 22",   // waiter → kitchen
  "M84 22 C 86 34, 83 40, 80 48",   // kitchen → receipt
  "M50 10 C 64 10, 74 14, 84 22",   // delivery → kitchen
];

/**
 * Animated Penny Perks POS story (replaces the old static billing card):
 * an orange point ignites, light trails draw themselves, then the
 * restaurant elements appear and connect — menu → waiter phone →
 * kitchen ticket → receipt (+ delivery chip) — before rearranging
 * into the closing composition. ScrollTrigger plays/reverses it.
 * Reduced motion: the final composition is shown statically.
 */
export default function AnimatedPosStory({ compact = false, delay = 0 }) {
  const rootRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return undefined;

    const ctx = gsap.context(() => {
      const q = (s) => root.querySelectorAll(s);
      const paths = q(".aos-path");
      paths.forEach((p) => {
        let len = 300;
        try {
          if (typeof p.getTotalLength === "function") len = p.getTotalLength();
        } catch { /* fallback length above */ }
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      });

      const tl = gsap.timeline({
        delay,
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // 1 · The point ignites, light expands
      tl.fromTo(".aos-point", { scale: 0, opacity: 1 }, { scale: 1, duration: 0.5, ease: "power3.out" })
        .fromTo(".aos-glow",
          { xPercent: -50, yPercent: -50, scale: 0.15, opacity: 0 },
          { scale: 1, opacity: 0.55, duration: 1.3, ease: "power2.inOut" }, "-=0.15")
        .fromTo(".aos-point", { opacity: 1 }, { opacity: 0, duration: 0.4 }, "-=0.5");

      // 2 · Light trails draw themselves
      tl.to(paths, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.18 }, "-=0.7");

      // 3 · Menu appears
      tl.fromTo(".aos-menu", { y: 26, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.7 }, "-=1.1");

      // 4 · Waiter takes the order (pulse travels menu → waiter)
      tl.fromTo(".aos-waiter", { x: -34, opacity: 0, scale: 0.94 }, { x: 0, opacity: 1, scale: 1, duration: 0.7 }, "-=0.25")
        .fromTo(".aos-waiter-check", { scale: 0, rotate: -30 }, { scale: 1, rotate: 0, duration: 0.45, ease: "back.out(2.2)" }, "-=0.2");

      // 5 · Order travels to the kitchen, ticket prints
      tl.fromTo(".aos-kitchen", { y: -22, opacity: 0, rotateX: 24, transformOrigin: "top center" },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.75, ease: "power2.out" }, "+=0.15");

      // 6 · Receipt generates (full) + delivery chip pops (full only)
      if (!compact) {
        tl.fromTo(".aos-receipt", { clipPath: "inset(0 0 100% 0)", opacity: 0 },
          { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.2")
          .fromTo(".aos-delivery", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.8)" }, "-=0.35");
      }

      // 7 · Travel pulses along every trail
      tl.fromTo(".aos-pulse", { opacity: 0 }, { opacity: 1, duration: 0.3 }, "-=0.4")
        .to(q(".aos-pulse"), {
          strokeDashoffset: -90, duration: 1.6, ease: "none", stagger: 0.12,
        }, "<");

      // 8 · Rearrange into the closing composition + message
      if (!compact) {
        tl.to(".aos-node", { scale: 0.94, duration: 0.9, ease: "power3.inOut", stagger: 0.05 }, "+=0.25")
          .to(".aos-menu", { x: 36, y: 18, duration: 0.9, ease: "power3.inOut" }, "<")
          .to(".aos-waiter", { x: 22, y: -12, duration: 0.9, ease: "power3.inOut" }, "<")
          .to(".aos-kitchen", { x: -36, y: 16, duration: 0.9, ease: "power3.inOut" }, "<")
          .to(".aos-receipt", { x: -20, y: -8, duration: 0.9, ease: "power3.inOut" }, "<")
          .fromTo(".aos-message", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }, "-=0.45");
      }
    }, root);

    return () => ctx.revert();
  }, [reduced, compact, delay]);

  const nodeBase = "absolute overflow-hidden rounded-2xl";
  const cardStyle = { background: "#202127", border: "1px solid #333842" };

  return (
    <div
      ref={rootRef}
      className="relative w-full overflow-hidden rounded-[28px]"
      style={{
        height: compact ? 270 : 680,
        background: "radial-gradient(42rem 22rem at 50% 42%, rgba(255,113,56,0.16), transparent 65%), linear-gradient(160deg,#202127,#111216 60%)",
        border: "1px solid #2b2e36",
      }}
      role="img"
      aria-label="Animated illustration of a Penny Perks POS workflow: a customer order taken by a waiter on a phone, sent to the kitchen ticket printer, and converted into a bill, with food delivery orders in the same system."
    >
      {/* Ambient glow + ignition point */}
      <div
        className="aos-glow pointer-events-none absolute left-1/2 top-[44%] rounded-full"
        style={{
          width: compact ? 260 : 420, height: compact ? 260 : 420,
          background: "radial-gradient(circle, rgba(255,113,56,0.5) 0%, rgba(255,177,138,0.16) 45%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="aos-point pointer-events-none absolute left-1/2 top-[44%] rounded-full"
        style={{ width: 10, height: 10, marginLeft: -5, marginTop: -5, background: "#FF7138", boxShadow: "0 0 26px 8px rgba(255,113,56,0.75)" }}
        aria-hidden="true"
      />

      {/* Connection trails */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">
        {PATHS.map((d, i) => (
          <path key={`b${i}`} className="aos-path" d={d} fill="none" stroke="rgba(255,113,56,0.4)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
        {PATHS.map((d, i) => (
          <path key={`p${i}`} className="aos-pulse" d={d} fill="none" stroke="#FFB18A" strokeWidth="2" strokeDasharray="3 9" vectorEffect="non-scaling-stroke" opacity="0" />
        ))}
      </svg>

      {/* MENU */}
      <div className={`aos-node aos-menu ${nodeBase} ${compact ? "left-[3%] top-[10%] w-32" : "left-[3%] top-[13%] w-40 md:w-48"}`} style={cardStyle}>
        <div className="float-slow p-3.5">
          <p className="flex items-center gap-2 text-[0.65rem] font-semibold tracking-widest" style={{ color: "#FFB18A" }}>
            <UtensilsCrossed size={13} aria-hidden /> MENU
          </p>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex items-center gap-2.5"><Croissant size={16} style={{ color: "#FF7138" }} aria-hidden /> Masala Dosa <span className="ml-auto font-mono text-xs" style={{ color: "#777982" }}>×1</span></li>
            <li className="flex items-center gap-2.5"><Coffee size={16} style={{ color: "#FF7138" }} aria-hidden /> Filter Coffee <span className="ml-auto font-mono text-xs" style={{ color: "#777982" }}>×2</span></li>
            <li className="flex items-center gap-2.5"><Soup size={16} style={{ color: "#FF7138" }} aria-hidden /> Pongal <span className="ml-auto font-mono text-xs" style={{ color: "#777982" }}>×1</span></li>
          </ul>
        </div>
      </div>

      {/* WAITER PHONE */}
      <div className={`aos-node aos-waiter ${nodeBase} ${compact ? "bottom-[8%] left-[14%] w-28" : "bottom-[21%] left-[13%] w-32 md:w-36"}`} style={{ ...cardStyle, borderRadius: 22 }}>
        <div className="float-slow p-3 text-center" style={{ animationDelay: "-2s" }}>
          <Smartphone className="mx-auto" size={20} style={{ color: "#FF7138" }} aria-hidden />
          <p className="mt-2 text-xs font-bold">Waiter app</p>
          <p className="text-[0.68rem] mt-0.5" style={{ color: "#A3A09A" }}>Table 4 · order sent</p>
          <span className="aos-waiter-check mt-2 inline-flex h-6 w-6 items-center justify-center rounded-full" style={{ background: "#FF7138", color: "#14100c" }} aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
        </div>
      </div>

      {/* KITCHEN TICKET */}
      <div className={`aos-node aos-kitchen ${nodeBase} ${compact ? "right-[3%] top-[8%] w-32" : "right-[3%] top-[11%] w-40 md:w-48"}`} style={{ background: "#F7F6F2", color: "#17191E", transform: "rotate(-2deg)" }}>
        <div className="float-slow p-3.5" style={{ animationDelay: "-4s" }}>
          <p className="flex items-center gap-2 font-mono text-[0.68rem] font-bold tracking-widest">
            <Printer size={13} aria-hidden /> KOT · TABLE 4
          </p>
          <p className="font-mono text-sm mt-2">1× Masala Dosa</p>
          <p className="font-mono text-sm">2× Filter Coffee</p>
          <p className="font-mono text-[0.7rem] mt-2" style={{ color: "#777982" }}>→ printed in kitchen</p>
        </div>
      </div>

      {/* RECEIPT + DELIVERY (full only) */}
      {!compact && (
        <>
          <div className="aos-node aos-receipt absolute bottom-[19%] right-[11%] w-36 md:w-44" style={cardStyle}>
            <div className="float-slow rounded-2xl p-3.5" style={{ animationDelay: "-1s" }}>
              <p className="flex items-center gap-2 text-[0.65rem] font-semibold tracking-widest" style={{ color: "#FFB18A" }}>
                <Receipt size={13} aria-hidden /> BILL GENERATED
              </p>
              <div className="mt-3 space-y-2" aria-hidden="true">
                <div className="h-2 w-4/5 rounded" style={{ background: "#333842" }} />
                <div className="h-2 w-3/5 rounded" style={{ background: "#333842" }} />
                <div className="h-2 w-2/3 rounded" style={{ background: "#262626" }} />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold" style={{ color: "#FFB18A" }}>
                <Check size={13} strokeWidth={3} aria-hidden /> Ready to print
              </p>
            </div>
          </div>
          <div className="aos-node aos-delivery absolute left-[41%] top-[5%] hidden sm:inline-flex" style={cardStyle}>
            <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold">
              <Bike size={15} style={{ color: "#FF7138" }} aria-hidden /> Swiggy · Zomato
            </span>
          </div>
        </>
      )}

      {/* Closing message */}
      {!compact && (
        <div className="aos-message pointer-events-none absolute inset-x-0 bottom-5 px-6 text-center">
          <p className="font-display text-xl font-black tracking-tight md:text-[1.65rem]" style={{ color: "#F7F6F2" }}>
            One Restaurant. <span style={{ color: "#FF7138" }}>One Connected System.</span>
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm" style={{ color: "#A3A09A" }}>
            Manage orders, kitchen operations, billing, and delivery orders from one connected POS platform.
          </p>
        </div>
      )}
    </div>
  );
}
