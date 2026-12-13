import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading, Seo, StatCounter } from "../components/ui";
import AnimatedPosStory from "../components/AnimatedPosStory";
import { FUTURE_PRODUCTS, LMS, POS, WHY } from "../lib/content";
import WorkCarousel from "../components/WorkCarousel";
import { Magnetic, Tilt, usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

function IntroOverlay({ onFinish }) {
  useEffect(() => {
    const t = setTimeout(onFinish, 1150);
    return () => clearTimeout(t);
  }, [onFinish]);
  // Portal: escapes the transformed page-enter ancestor that would
  // otherwise break `fixed` positioning after scroll-restored reloads.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
      style={{ background: "#111216" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onClick={onFinish}
      role="img"
      aria-label="Penny Perks"
    >
      {/* Expanding ambient light */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-full"
        style={{
          width: "85vmin", height: "85vmin",
          background: "radial-gradient(circle, rgba(255,113,56,0.32) 0%, rgba(255,113,56,0.07) 45%, transparent 70%)",
        }}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Logo through a mask, gaining an orange glow */}
      <div className="relative overflow-hidden" style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
        <motion.p
          className="font-display font-black"
          style={{ fontSize: "clamp(2.2rem, 8vw, 5rem)", letterSpacing: "-0.03em" }}
          initial={{ opacity: 0, y: 16, scale: 0.97, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", textShadow: ["0 0 0 rgba(255,113,56,0)", "0 0 22px rgba(255,113,56,0.28)"] }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Penny<span style={{ color: "#FF7138" }}> Perks</span>
        </motion.p>
      </div>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onFinish(); }}
        className="btn-ghost absolute bottom-6 right-6"
        style={{ padding: "0.5rem 1.1rem", fontSize: "0.85rem" }}
      >
        Skip intro →
      </button>
    </motion.div>,
    document.body
  );
}

function ServiceRow({ s, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div
      className="card overflow-hidden"
      style={{ background: "#FFFFFF", borderColor: "#E8E5DD" }}
      onMouseEnter={() => setOpen(true)}
    >
      <button
        type="button"
        className="flex w-full items-center gap-5 p-6 md:p-7 text-left"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span
          className="font-mono text-xl transition-all duration-500"
          style={{ color: open ? "#FF7138" : "#6b6b6b", transform: open ? "translateX(6px)" : "none" }}
        >
          {s.no}
        </span>
        <span className="font-display text-2xl md:text-3xl font-black flex-1" style={{ color: "#17191E" }}>{s.title}</span>
        <ChevronDown
          size={20} aria-hidden
          style={{ color: "#FF7138", transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)", transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 0.55s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div className="overflow-hidden">
          <p className="px-6 md:px-7 pb-7 max-w-3xl leading-relaxed" style={{ color: "#777982", paddingLeft: "calc(1.5rem + 44px)" }}>
            {s.text}
          </p>
        </div>
      </div>
    </div>
  );
}

const STORY_PHRASES = [
  { title: "Works without internet.", detail: "Billing never stops, even when Wi-Fi does." },
  { title: "Built for India.", detail: "GST reports, Swiggy and Zomato orders and Tamil support, out of the box." },
  { title: "Priced for small businesses.", detail: "One clear yearly price, with no per-transaction fees." },
];

/**
 * Apple-style pinned headline sequence (desktop): three statements
 * crossfade as you scroll. On mobile / reduced motion they simply
 * stack — no pinning, no hijacking.
 */
function StoryPhrases() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const phraseRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const phrases = phraseRefs.current.filter(Boolean);
      if (!sectionRef.current || phrases.length < 3) return undefined;
      gsap.set(phrases, { opacity: 0, y: 36 });
      gsap.set(phrases[0], { opacity: 1, y: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=140%",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => setActive(Math.min(2, Math.floor(self.progress * 3))),
        },
      });
      tl.to(phrases[0], { opacity: 0, y: -36, duration: 0.33, ease: "power2.in" })
        .fromTo(phrases[1], { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.33, ease: "power2.out" })
        .to(phrases[1], { opacity: 0, y: -36, duration: 0.33, ease: "power2.in" }, "+=0.3")
        .fromTo(phrases[2], { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.33, ease: "power2.out" });
      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden px-5 lg:h-screen" aria-label="Why Penny Perks">
      <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center gap-12 py-24 text-center lg:h-full lg:gap-0">
        {STORY_PHRASES.map((p, i) => (
          <div
            key={p.title}
            ref={(el) => { phraseRefs.current[i] = el; }}
            className="lg:absolute lg:inset-0 lg:flex lg:flex-col lg:items-center lg:justify-center"
          >
            <p className="font-display font-black tracking-tight text-4xl leading-tight md:text-6xl">
              {i === 1 ? <>Built for <span style={{ color: "#FF7138" }}>India.</span></> : p.title}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-lg" style={{ color: "#A3A09A" }}>{p.detail}</p>
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 gap-2 lg:flex" aria-hidden="true">
        {STORY_PHRASES.map((p, i) => (
          <span
            key={p.title}
            className="rounded-full transition-all duration-500"
            style={{ width: i === active ? 26 : 8, height: 8, background: i === active ? "#FF7138" : "#3a3a3a" }}
          />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const reduced = usePrefersReducedMotion();
  const [introDone, setIntroDone] = useState(
    () => reduced || (typeof sessionStorage !== "undefined" && sessionStorage.getItem("pp_intro") === "1")
  );
  const heroRef = useRef(null);
  const mockScrollRef = useRef(null);
  const mockRef = useRef(null);
  const mockInnerRef = useRef(null);
  const headRef = useRef(null);
  const spotRef = useRef(null);

  const finishIntro = () => {
    setIntroDone(true);
    try { sessionStorage.setItem("pp_intro", "1"); } catch { /* private mode */ }
  };

  /* Hero entrance timeline (starts after the intro overlay leaves). */
  useEffect(() => {
    if (!introDone || reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(".hero-word", { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "power4.out" })
        .fromTo(".hero-fade", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, "-=0.45")
        .fromTo(".hero-sub", { opacity: 0, filter: "blur(10px)", y: 10 }, { opacity: 1, filter: "blur(0px)", y: 0, duration: 0.8 }, "-=0.5")
        .fromTo(".hero-mock", { y: 70, opacity: 0, rotateX: 8 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.05, ease: "power3.out" }, "-=0.55")
        .fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12 }, "-=0.6");
    }, heroRef);
    return () => ctx.revert();
  }, [introDone, reduced]);

  /* Scroll-scrubbed statement + hero mockup parallax. */
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      if (mockScrollRef.current) {
        // Apple-style: product starts angled/foreshortened, rotates flat as you scroll into the hero.
        gsap.fromTo(
          mockScrollRef.current,
          { rotationX: 10, scale: 0.95, y: 36 },
          {
            rotationX: 0, scale: 1, y: 0, ease: "none",
            scrollTrigger: { trigger: heroRef.current, start: "top 90%", end: "top 25%", scrub: 0.8 },
          }
        );
      }
      if (mockRef.current) {
        gsap.to(mockRef.current, {
          y: -24, ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
        });
      }
      if (headRef.current) {
        // Hero copy gracefully recedes as the story takes over.
        gsap.to(headRef.current, {
          opacity: 0.3, ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
        });
      }
    });
    return () => ctx.revert();
  }, [reduced]);

  /* Hero mouse layers: cursor spotlight + depth parallax (fine-pointer only). */
  useEffect(() => {
    if (!introDone || reduced) return;
    const hero = heroRef.current;
    if (!hero || !window.matchMedia?.("(pointer: fine)").matches) return;
    const spot = spotRef.current;
    if (spot) gsap.set(spot, { xPercent: -50, yPercent: -50, opacity: 0 });
    const spotX = spot && gsap.quickTo(spot, "x", { duration: 0.7, ease: "power3" });
    const spotY = spot && gsap.quickTo(spot, "y", { duration: 0.7, ease: "power3" });
    const headX = headRef.current && gsap.quickTo(headRef.current, "x", { duration: 0.9, ease: "power3" });
    const headY = headRef.current && gsap.quickTo(headRef.current, "y", { duration: 0.9, ease: "power3" });
    const mockRX = mockInnerRef.current && gsap.quickTo(mockInnerRef.current, "rotationX", { duration: 0.8, ease: "power3" });
    const mockRY = mockInnerRef.current && gsap.quickTo(mockInnerRef.current, "rotationY", { duration: 0.8, ease: "power3" });
    const mockX = mockInnerRef.current && gsap.quickTo(mockInnerRef.current, "x", { duration: 0.9, ease: "power3" });

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      if (spot) {
        gsap.to(spot, { opacity: 1, duration: 0.4, overwrite: "auto" });
        spotX?.(e.clientX - r.left);
        spotY?.(e.clientY - r.top);
      }
      headX?.(nx * -7);
      headY?.(ny * -5);
      mockRY?.(nx * 4);
      mockRX?.(ny * -3);
      mockX?.(nx * 9);
    };
    const onLeave = () => {
      if (spot) gsap.to(spot, { opacity: 0, duration: 0.5 });
      headX?.(0); headY?.(0); mockRX?.(0); mockRY?.(0); mockX?.(0);
    };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, [introDone, reduced]);

  const headlineWords = ["Technology", "that", "moves", "your", "business", "forward."];

  return (
    <>
      <Seo
        title="Penny Perks — Technology that moves your business forward."
        description="Simple, intelligent software built for the way businesses actually work — starting with Penny Perks POS, live in 5 outlets across Tamil Nadu."
      />
      <AnimatePresence>{!introDone && <IntroOverlay onFinish={finishIntro} />}</AnimatePresence>

      {/* HERO */}
      <section ref={heroRef} className="spotlight spotlight-animated relative overflow-hidden px-5 pt-36 pb-16 md:pt-44 md:pb-24">
        {/* illumination layer (CSS gradient in .spotlight::before) + cursor spotlight */}
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 rounded-full"
          style={{
            width: 640, height: 640, opacity: 0,
            background: "radial-gradient(circle, rgba(255,113,56,0.13) 0%, rgba(255,113,56,0.05) 42%, transparent 68%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div ref={headRef} style={{ willChange: "transform" }}>
            <span className="badge badge-brand hero-fade inline-block">StartupTN-registered startup</span>
            <p className="font-serif italic text-2xl md:text-3xl mt-6 hero-fade" style={{ color: "#FFB18A" }}>
              simple, intelligent software —
            </p>
            <h1
              aria-label="Technology that moves your business forward."
              className="font-display font-black leading-[0.95] tracking-tight text-5xl md:text-7xl xl:text-8xl mt-2"
            >
              {headlineWords.map((w, i) => (
                <span key={i} aria-hidden="true" style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.09em", marginBottom: "-0.09em", marginRight: "0.22em" }}>
                  <span className="hero-word inline-block" style={i >= 3 ? { color: "#FF7138" } : undefined}>
                    {w}
                  </span>
                </span>
              ))}
            </h1>
            <p className="eyebrow mt-6 hero-sub">Software for Indian restaurants and campuses</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed hero-sub" style={{ color: "#A3A09A" }}>
              Simple, intelligent software built for the way businesses actually work.
              Starting with Penny Perks POS — live in 5 outlets across Tamil Nadu.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="hero-cta inline-block">
                <Magnetic>
                  <Link to="/products" className="btn-primary">
                    Explore our products <ArrowRight size={16} aria-hidden />
                  </Link>
                </Magnetic>
              </span>
              <span className="hero-cta inline-block">
                <Magnetic>
                  <Link to="/contact" className="btn-ghost">Book a free demo</Link>
                </Magnetic>
              </span>
            </div>
          </div>
          <div ref={mockRef} className="hero-mock relative" style={{ perspective: 1200 }}>
            <div ref={mockScrollRef} style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
              <div ref={mockInnerRef} style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
                <AnimatedPosStory delay={1.2} />
              </div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-16 flex max-w-7xl items-center gap-3" aria-hidden="true" style={{ color: "#A3A09A" }}>
          <span className="relative block h-9 w-5 rounded-full" style={{ border: "1px solid #3a3a3a" }}>
            <span className="scroll-dot absolute left-1/2 top-1.5 block h-1.5 w-1.5 -translate-x-1/2 rounded-full" style={{ background: "#FF7138" }} />
          </span>
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="px-5 py-8" style={{ borderTop: "1px solid #262626", borderBottom: "1px solid #262626" }}>
        <p className="text-center text-sm md:text-base" style={{ color: "#A3A09A" }}>
          Registered with StartupTN · Udyam-registered MSME · Supported by startup programs from{" "}
          <span className="font-semibold" style={{ color: "#F5F3EE" }}>MongoDB, Auth0, Notion and Zoho</span>
        </p>
      </section>

      {/* MARQUEES — technology strip + supported-by ticker (pause on hover) */}
      <section className="marquee-hover overflow-hidden py-5" style={{ borderBottom: "1px solid #262626" }} aria-label="Technology highlights">
        <div className="marquee marquee-slow font-mono text-sm tracking-widest" style={{ color: "#FFB18A", opacity: 0.85 }}>
          {[0, 1].map((dup) => (
            <span key={dup} className="flex gap-10 shrink-0" aria-hidden={dup === 1}>
              {["OFFLINE-FIRST BILLING", "KOT AUTO-PRINT", "WAITER PHONE ORDERS", "SWIGGY + ZOMATO IN ONE SCREEN", "GST-READY REPORTS", "ENGLISH + TAMIL"].map((t) => (
                <span key={t} className="shrink-0">{t} <span style={{ color: "#F5F3EE" }}>•</span></span>
              ))}
            </span>
          ))}
        </div>
      </section>

      {/* PINNED STORY — three statements crossfade while scrolling (desktop) */}
      <StoryPhrases />

      {/* STATS — pearl light section */}
      <section className="px-5 py-20 md:py-24" style={{ background: "#F7F6F2" }}>
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal><StatCounter tone="light" value={5} label="restaurant outlets running Penny Perks POS" /></Reveal>
          <Reveal>
            <StatCounter tone="light" value={1} label="day typical setup time" footnote="Typical setup time — confirm scheduling for your outlet." />
          </Reveal>
          <Reveal><StatCounter tone="light" value={100} suffix="%" label="offline-capable billing" /></Reveal>
          <Reveal><StatCounter tone="light" value={9} label="engineers on the team" /></Reveal>
        </div>
      </section>

      {/* PRODUCTS — calm two-up showcase; "what's next" panel below */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="what we build —" title="Products" />
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full">
              <Tilt>
                <Link to="/products/pos" className="card block p-8 h-full" data-cursor="VIEW">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm" style={{ color: "#FF7138" }}>01</span>
                    <span className="badge badge-brand">{POS.badge}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-black mt-5">{POS.name}</h3>
                  <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{POS.tagline}</p>
                  <p className="mt-4 text-sm font-mono" style={{ color: "#FFB18A" }}>{POS.keywords}</p>
                  <div className="mt-6"><AnimatedPosStory compact /></div>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FFB18A" }}>
                    See it in action <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </Tilt>
              </div>
            </Reveal>
            <Reveal>
              <div className="h-full">
              <Tilt>
                <Link to="/products/lms" className="card block p-8 h-full" data-cursor="VIEW">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm" style={{ color: "#FF7138" }}>02</span>
                    <span className="badge">{LMS.badge}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-black mt-5">{LMS.name}</h3>
                  <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{LMS.tagline}</p>
                  <ul className="mt-6 space-y-2" style={{ color: "#C9C6BF" }}>
                    {LMS.features.slice(0, 4).map((f) => (
                      <li key={f}>— {f}</li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold" style={{ color: "#FFB18A" }}>
                    Join the early access list <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </Tilt>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-6">
            <div className="card p-6 md:p-8">
              <p className="eyebrow">What&apos;s next at Penny Perks</p>
              <p className="mt-2" style={{ color: "#A3A09A" }}>We&apos;re building more. Be the first to know.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {FUTURE_PRODUCTS.map((name) => (
                    <div key={name} className="rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1" style={{ border: "1px solid #262626", background: "#101010" }}>
                      <Lock className="mx-auto" size={18} style={{ color: "#FF7138" }} aria-hidden />
                      <p className="mt-3 font-display font-bold">{name}</p>
                      <p className="badge mt-2">Coming soon</p>
                    </div>
                  ))}
                </div>
                <Link to="/services" className="mt-6 inline-block font-semibold hover:text-[#FFB18A]" style={{ color: "#C9C6BF" }}>
                  Need custom software? See our services →
                </Link>
              </div>
            </Reveal>
        </div>
      </section>

      {/* WHY — pearl light section, white cards */}
      <section className="px-5 py-20 md:py-24" style={{ background: "#F7F6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="font-display font-black tracking-tight text-3xl md:text-5xl" style={{ color: "#17191E" }}>Why Penny Perks</h2>
            <p className="eyebrow mt-3">Four promises, kept daily</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title}>
                <Tilt>
                  <div className="card p-6 h-full" style={{ background: "#FFFFFF", borderColor: "#E8E5DD" }}>
                    <span className="font-mono" style={{ color: "#FF7138" }}>0{i + 1}</span>
                    <h3 className="font-display text-xl font-bold mt-3" style={{ color: "#17191E" }}>{w.title}</h3>
                    <p className="mt-2 leading-relaxed" style={{ color: "#777982" }}>{w.text}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK — draggable carousel */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="our work — drag to explore" title="Made for real counters and classrooms" />
          <WorkCarousel />
          <p className="mt-6 text-sm" style={{ color: "#A3A09A" }}>
            Restaurant owner stories and logos are published with written permission —{" "}
            <Link to="/customers" className="font-semibold link-sweep hover:text-[#FFB18A]">see our customer work</Link>.
          </p>
        </div>
      </section>

      {/* SERVICES — pearl light section, expanding white rows */}
      <section className="px-5 py-20 md:py-24" style={{ background: "#F7F6F2" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="font-display font-black tracking-tight text-3xl md:text-5xl" style={{ color: "#17191E" }}>Services</h2>
            <p className="eyebrow mt-3">Alongside our products — hover or tap to expand</p>
          </div>
          <div className="space-y-4">
            {[
              { no: "01", title: "Web platforms", text: "Role-based web applications with payments, reports and email, like psgvg.in — dyslexia screening for schools in Coimbatore." },
              { no: "02", title: "Court display board systems", text: "Cause-list display boards for DRAT and DRT, Chennai — the day's hearings and case status on screens." },
              { no: "03", title: "Custom business software", text: "Billing, booking and approval workflows built for your team, the way you actually work." },
            ].map((s, i) => (
              <Reveal key={s.no}><ServiceRow s={s} index={i} /></Reveal>
            ))}
          </div>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-[#FF7138]" style={{ color: "#17191E" }}>
            All services <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      {/* FINAL CTA — orange gradient environment */}
      <section
        className="relative overflow-hidden px-5 py-24 md:py-32"
        style={{ background: "linear-gradient(120deg, #FF7138 0%, #FF9A5C 55%, #FFB18A 100%)" }}
      >
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <p className="font-serif italic text-2xl" style={{ color: "#5C2410" }}>Running a restaurant or a campus?</p>
          <h2 className="font-display font-black tracking-tight text-4xl md:text-6xl mt-3" style={{ color: "#17191E" }}>
            See Penny Perks POS in your restaurant.
          </h2>
          <p className="mt-4 text-lg" style={{ color: "#4A2A18" }}>
            Book a 20-minute demo, free, at your outlet or online.
          </p>
          <Magnetic className="mt-8 inline-block">
            <Link
              to="/contact"
              className="btn-primary"
              style={{ fontSize: "1.05rem", padding: "1rem 2rem", background: "#111216", borderColor: "#111216", color: "#F7F6F2" }}
            >
              Book a free demo <ArrowRight size={18} aria-hidden />
            </Link>
          </Magnetic>
        </Reveal>
      </section>
    </>
  );
}
