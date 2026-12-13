import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeftRight, Bike, Check, Coffee, Croissant, FileBarChart, Printer, Receipt, Smartphone, Soup,
} from "lucide-react";
import { Reveal, SectionHeading } from "../components/ui";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    title: "Orders Start Here.",
    detail: "Waiters take orders from their phones — menu items, one tap at a time, straight from the table.",
  },
  {
    title: "Every Order, Instantly Connected.",
    detail: "Each order is received and processing the moment it is placed — connected across the counter, with no re-entry.",
  },
  {
    title: "The Kitchen Always Knows.",
    detail: "Kitchen order tickets print automatically, and every ticket moves from preparing to ready in view of the team.",
  },
  {
    title: "Billing Without the Bottlenecks.",
    detail: "Bills assemble cleanly as items are served — with GST-ready reports ready at day close.",
  },
  {
    title: "One Restaurant. One Connected System.",
    detail: "Delivery orders from Swiggy and Zomato arrive in the same stream as counter and waiter orders.",
  },
];

const TRAILS = [
  "M22 30 C 30 44, 34 52, 38 62", // menu → phone
  "M38 62 C 52 48, 66 40, 80 34", // phone → kitchen
  "M80 34 C 84 48, 82 56, 78 66", // kitchen → receipt
  "M58 12 C 68 16, 74 24, 80 34", // delivery → kitchen
];

function NodeShell({ className = "", style, children }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <div className="float-slow h-full w-full" style={{ background: "#202127", border: "1px solid #333842", borderRadius: 18, padding: "0.8rem" }}>
        {children}
      </div>
    </div>
  );
}

/** Mobile / reduced-motion version: chapters stack naturally, no pinning. */
function StackedChapters() {
  const icons = [Smartphone, ArrowLeftRight, Printer, Receipt, Bike];
  return (
    <div className="space-y-5">
      {CHAPTERS.map((c, i) => {
        const Icon = icons[i];
        return (
          <Reveal key={c.title}>
            <div className="card p-6">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full shrink-0" style={{ background: "rgba(255,113,56,0.14)", color: "#FF7138" }}>
                  <Icon size={19} aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs" style={{ color: "#FF7138" }}>CHAPTER 0{i + 1}</p>
                  <h3 className="font-display text-xl font-black">{c.title}</h3>
                </div>
              </div>
              <p className="mt-3 leading-relaxed" style={{ color: "#A3A09A" }}>{c.detail}</p>
            </div>
          </Reveal>
        );
      })}
      <p className="text-xs" style={{ color: "#A3A09A" }}>Illustrative walkthrough of supported Penny Perks POS capabilities.</p>
    </div>
  );
}

/**
 * Pinned, scrub-driven POS story (desktop ≥900px). Five chapters play
 * in proportion to scroll; the section releases smoothly at the end.
 * Below that width — and for reduced motion — chapters stack naturally.
 */
export default function PosScrollStory() {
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
      const root = stageRef.current;
      const section = sectionRef.current;
      if (!root || !section) return undefined;
      const ctx = gsap.context(() => {
        const q = (s) => section.querySelectorAll(s);
        const paths = q(".pss-trail");
        paths.forEach((p) => {
          let len = 300;
          try { if (typeof p.getTotalLength === "function") len = p.getTotalLength(); } catch { /* fallback */ }
          p.style.strokeDasharray = `${len}`;
          p.style.strokeDashoffset = `${len}`;
        });
        gsap.set(q(".pss-status-processing, .pss-status-ready"), { opacity: 0 });
        gsap.set(q(".pss-text"), { opacity: 0, y: 28 });
        gsap.set(q(".pss-text")[0], { opacity: 1, y: 0 });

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
              if (idx !== activeRef.current) {
                activeRef.current = idx;
                setActive(idx);
              }
            },
          },
        });

        const textSwap = (from, to, at) => {
          tl.to(q(".pss-text")[from], { opacity: 0, y: -22, duration: 0.35, ease: "power2.in" }, at)
            .fromTo(q(".pss-text")[to], { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.4 }, at + 0.12);
        };

        // Chapter 1 — Orders Start Here
        tl.fromTo(".pss-glow", { xPercent: -50, yPercent: -50, scale: 0.2, opacity: 0 }, { scale: 1, opacity: 0.5, duration: 0.7, ease: "power2.inOut" }, 0)
          .fromTo(".pss-menu", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.1)
          .fromTo(".pss-item", { x: -16, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.13, duration: 0.35 }, 0.35)
          .fromTo(".pss-phone", { x: -36, opacity: 0, rotateY: 16 }, { x: 0, opacity: 1, rotateY: 0, duration: 0.55 }, 0.45)
          .to(".pss-item-dosa", { backgroundColor: "rgba(255,113,56,0.22)", duration: 0.3 }, 1.0)
          .fromTo(".pss-chip", { opacity: 0, x: 0, y: 0, scale: 0.8 }, { opacity: 1, x: 150, y: 92, scale: 1, duration: 0.55, ease: "power2.inOut" }, 1.1)
          .to(".pss-chip", { opacity: 0, scale: 0.7, duration: 0.25 }, 1.7);

        // Chapter 2 — Smart Order Processing
        textSwap(0, 1, 1.55);
        tl.to(paths, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.12 }, 1.7)
          .to(".pss-status-received", { opacity: 0, duration: 0.25 }, 2.3)
          .fromTo(".pss-status-processing", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 }, 2.3)
          .fromTo(".pss-phone", { rotateY: 0 }, { rotateY: 10, duration: 0.35, yoyo: true, repeat: 1 }, 2.2);

        // Chapter 3 — Kitchen Operations
        textSwap(1, 2, 2.75);
        tl.fromTo(".pss-ticket", { x: 80, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.18, duration: 0.5 }, 2.9)
          .to(".pss-status-prep", { opacity: 0, duration: 0.25 }, 3.6)
          .fromTo(".pss-status-ready", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3 }, 3.6);

        // Chapter 4 — Billing and Payments
        textSwap(2, 3, 3.9);
        tl.to(".pss-kitchen", { x: -34, scale: 0.94, opacity: 0.55, duration: 0.5 }, 4.0)
          .fromTo(".pss-receipt", { clipPath: "inset(0 0 100% 0)", opacity: 0 }, { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.6 }, 4.1)
          .fromTo(".pss-line", { scaleX: 0 }, { scaleX: 1, stagger: 0.13, duration: 0.3, transformOrigin: "left" }, 4.4)
          .fromTo(".pss-success", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" }, 5.0)
          .fromTo(".pss-report", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 5.0);

        // Chapter 5 — Connected Delivery Orders
        textSwap(3, 4, 5.35);
        tl.fromTo(".pss-delivery", { x: (i) => (i === 0 ? -90 : 90), opacity: 0 }, { x: 0, opacity: 1, stagger: 0.15, duration: 0.5 }, 5.5)
          .to(".pss-node", { scale: 0.95, duration: 0.5, ease: "power2.inOut" }, 6.0)
          .fromTo(".pss-final", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5 }, 6.1)
          .to({}, { duration: 0.5 });
      }, section); // scope to whole section so chapter texts (outside stage) are included
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [reduced]);

  if (reduced) {
    return (
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="How Penny Perks POS works" />
          <StackedChapters />
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Desktop pinned story */}
      <section ref={sectionRef} className="relative hidden min-[900px]:block">
        <div className="grid h-screen items-center gap-8 px-5">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 min-[900px]:grid-cols-[2fr_3fr]">
            {/* Chapter text stack */}
            <div className="relative">
              <p className="eyebrow mb-4">Scroll the story</p>
              <div className="relative h-[280px]">
                {CHAPTERS.map((c) => (
                  <div key={c.title} className="pss-text absolute inset-0 flex flex-col justify-center" style={{ opacity: c.title === CHAPTERS[0].title ? 1 : 0 }}>
                    <p className="font-mono text-sm" style={{ color: "#FF7138" }}>CHAPTER {CHAPTERS.indexOf(c) + 1} / 05</p>
                    <h3 className="font-display text-3xl xl:text-4xl font-black tracking-tight mt-3">{c.title}</h3>
                    <p className="mt-4 leading-relaxed max-w-md" style={{ color: "#A3A09A" }}>{c.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 h-1 w-56 overflow-hidden rounded-full" style={{ background: "#262626" }} aria-hidden="true">
                <div ref={barRef} className="h-full w-full origin-left" style={{ background: "#FF7138", transform: "scaleX(0)" }} />
              </div>
              <div className="mt-4 flex gap-2" aria-hidden="true">
                {CHAPTERS.map((c, i) => (
                  <span key={c.title} className="rounded-full transition-all duration-500" style={{ width: i === active ? 26 : 8, height: 8, background: i === active ? "#FF7138" : "#3a3a3a" }} />
                ))}
              </div>
            </div>

            {/* Visual stage */}
            <div
              ref={stageRef}
              className="relative h-[540px] w-full overflow-hidden rounded-[28px]"
              style={{
                background: "radial-gradient(42rem 22rem at 50% 42%, rgba(255,113,56,0.16), transparent 65%), linear-gradient(160deg,#202127,#111216 60%)",
                border: "1px solid #2b2e36",
              }}
              role="img"
              aria-label="Animated walkthrough of the Penny Perks POS workflow from order to kitchen to billing and delivery."
            >
              <div className="pss-glow pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] rounded-full" style={{ background: "radial-gradient(circle, rgba(255,113,56,0.45) 0%, rgba(255,177,138,0.13) 45%, transparent 70%)" }} aria-hidden="true" />

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">
                {TRAILS.map((d, i) => (
                  <path key={i} className="pss-trail" d={d} fill="none" stroke="rgba(255,113,56,0.45)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                ))}
              </svg>

              {/* Menu */}
              <NodeShell className="pss-node pss-menu left-[3%] top-[9%] w-[42%] max-w-[220px]">
                <p className="text-[0.65rem] font-semibold tracking-widest" style={{ color: "#FFB18A" }}>MENU</p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="pss-item pss-item-dosa flex items-center gap-2.5 rounded-lg px-2 py-1">
                    <Croissant size={16} style={{ color: "#FF7138" }} aria-hidden /> Masala Dosa
                  </li>
                  <li className="pss-item flex items-center gap-2.5 rounded-lg px-2 py-1">
                    <Coffee size={16} style={{ color: "#FF7138" }} aria-hidden /> Filter Coffee
                  </li>
                  <li className="pss-item flex items-center gap-2.5 rounded-lg px-2 py-1">
                    <Soup size={16} style={{ color: "#FF7138" }} aria-hidden /> Pongal
                  </li>
                </ul>
              </NodeShell>

              {/* Flying selected-item chip */}
              <div className="pss-chip absolute left-[15%] top-[30%] z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold opacity-0" style={{ background: "#FF7138", color: "#14100c" }} aria-hidden="true">
                Masala Dosa ×1
              </div>

              {/* Waiter phone */}
              <NodeShell className="pss-node pss-phone bottom-[9%] left-[22%] w-[34%] max-w-[180px]" style={{ borderRadius: 22 }}>
                <div className="text-center">
                  <Smartphone className="mx-auto" size={20} style={{ color: "#FF7138" }} aria-hidden />
                  <p className="mt-2 text-xs font-bold">Waiter app</p>
                  <p className="text-[0.68rem]" style={{ color: "#A3A09A" }}>Table 4</p>
                  <div className="relative mx-auto mt-3 h-6 w-28">
                    <span className="pss-status-received absolute inset-0 inline-flex items-center justify-center rounded-full text-[0.68rem] font-bold" style={{ border: "1px solid #3a3f47", color: "#C9C6BF" }}>Received</span>
                    <span className="pss-status-processing absolute inset-0 inline-flex items-center justify-center rounded-full text-[0.68rem] font-bold" style={{ background: "rgba(255,113,56,0.16)", color: "#FFB18A", border: "1px solid rgba(255,113,56,0.5)" }}>Processing…</span>
                  </div>
                </div>
              </NodeShell>

              {/* Kitchen tickets */}
              <div className="pss-kitchen absolute right-[4%] top-[8%] w-[44%] max-w-[230px]">
                <div className="relative h-[190px]">
                  <div className="pss-ticket absolute inset-x-3 top-5 rounded-2xl p-3 opacity-60" style={{ background: "#EDEAE3", color: "#17191E", transform: "rotate(5deg)" }} aria-hidden="true">
                    <p className="font-mono text-[0.65rem] font-bold">KOT · TABLE 2</p>
                    <p className="font-mono text-xs mt-1">1× Pongal</p>
                  </div>
                  <div className="pss-ticket absolute inset-x-0 top-0 rounded-2xl p-3.5 shadow-xl" style={{ background: "#F7F6F2", color: "#17191E", transform: "rotate(-2deg)" }}>
                    <p className="flex items-center gap-2 font-mono text-[0.68rem] font-bold tracking-widest">
                      <Printer size={13} aria-hidden /> KOT · TABLE 4
                    </p>
                    <p className="font-mono text-sm mt-2">1× Masala Dosa</p>
                    <p className="font-mono text-sm">2× Filter Coffee</p>
                    <div className="relative mt-3 h-6 w-28">
                      <span className="pss-status-prep absolute inset-0 inline-flex items-center justify-center rounded-full text-[0.68rem] font-bold" style={{ border: "1px solid #c9c4b8", color: "#555a63" }}>Preparing</span>
                      <span className="pss-status-ready absolute inset-0 inline-flex items-center justify-center gap-1 rounded-full text-[0.68rem] font-bold text-white" style={{ background: "#FF7138" }}>
                        <Check size={12} strokeWidth={3} aria-hidden /> Ready
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Receipt */}
              <NodeShell className="pss-node pss-receipt bottom-[8%] right-[6%] w-[42%] max-w-[220px]">
                <p className="flex items-center gap-2 text-[0.65rem] font-semibold tracking-widest" style={{ color: "#FFB18A" }}>
                  <Receipt size={13} aria-hidden /> BILL
                  <span className="pss-success ml-auto inline-flex h-6 w-6 items-center justify-center rounded-full" style={{ background: "#FF7138", color: "#14100c" }} aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                </p>
                <div className="relative mt-3 space-y-2" aria-hidden="true">
                  <div className="pss-line h-2 w-4/5 rounded" style={{ background: "#333842" }} />
                  <div className="pss-line h-2 w-3/5 rounded" style={{ background: "#333842" }} />
                  <div className="pss-line h-2 w-2/3 rounded" style={{ background: "#262626" }} />
                </div>
                <p className="mt-3 text-xs font-semibold" style={{ color: "#FFB18A" }}>Payment confirmed</p>
              </NodeShell>

              {/* GST report chip */}
              <div className="pss-report absolute bottom-[5%] left-[46%] inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold" style={{ background: "#202127", border: "1px solid #333842" }} aria-hidden="true">
                <FileBarChart size={14} style={{ color: "#FF7138" }} /> GST-ready reports
              </div>

              {/* Delivery cards */}
              <div className="pss-delivery absolute left-[38%] top-[4%] inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold" style={{ background: "#202127", border: "1px solid #333842" }} aria-hidden="true">
                <Bike size={14} style={{ color: "#FF7138" }} /> Swiggy
              </div>
              <div className="pss-delivery absolute right-[36%] top-[4%] inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold" style={{ background: "#202127", border: "1px solid #333842" }} aria-hidden="true">
                <Bike size={14} style={{ color: "#FF7138" }} /> Zomato
              </div>

              {/* Closing message */}
              <div className="pss-final pointer-events-none absolute inset-x-0 bottom-[4%] px-6 text-center opacity-0">
                <p className="font-display text-xl xl:text-2xl font-black tracking-tight" style={{ color: "#F7F6F2" }}>
                  One Restaurant. <span style={{ color: "#FF7138" }}>One Connected System.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / tablet stacked chapters */}
      <section className="px-5 py-20 min-[900px]:hidden">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="How Penny Perks POS works" />
          <StackedChapters />
        </div>
      </section>
    </>
  );
}
