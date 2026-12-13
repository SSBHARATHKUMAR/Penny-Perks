import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowRight, Lock, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { PosMockup, Reveal, SectionHeading, Seo, StatCounter } from "../components/ui";
import { FUTURE_PRODUCTS, LMS, POS, WHY } from "../lib/content";
import Hero3D from "../components/Hero3D";
import WorkCarousel from "../components/WorkCarousel";
import { Magnetic, Tilt, usePrefersReducedMotion } from "../motion/primitives";
import ParticleBackground from "../motion/ParticleBackground";

gsap.registerPlugin(ScrollTrigger);

function IntroOverlay({ onFinish }) {
  useEffect(() => {
    const t = setTimeout(onFinish, 2200);
    return () => clearTimeout(t);
  }, [onFinish]);
  const ring = (size, delay, dur, reverse) => (
    <motion.div
      aria-hidden="true"
      className="absolute rounded-full"
      style={{
        width: size, height: size,
        border: "1.5px solid rgba(255,106,26,0.55)",
        borderTopColor: "rgba(255,179,122,0.95)",
      }}
      initial={{ scale: 0.05, opacity: 0 }}
      animate={{ scale: 1, opacity: [0, 1, 0.85], rotate: reverse ? -360 : 360 }}
      transition={{
        scale: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 1.6, delay },
        rotate: { duration: dur, delay, repeat: Infinity, ease: "linear" },
      }}
    />
  );
  // Portal: escapes the transformed page-enter ancestor that would
  // otherwise break `fixed` positioning after scroll-restored reloads.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden"
      style={{ background: "#0E0E0E" }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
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
          background: "radial-gradient(circle, rgba(255,106,26,0.32) 0%, rgba(255,106,26,0.07) 45%, transparent 70%)",
        }}
        initial={{ scale: 0.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
      />
      {ring("34vmin", 0.15, 7, false)}
      {ring("52vmin", 0.3, 11, true)}
      {ring("72vmin", 0.45, 15, false)}
      {/* The particle that starts it all */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-full"
        style={{ width: 10, height: 10, background: "#FF6A1A", boxShadow: "0 0 24px 6px rgba(255,106,26,0.75)" }}
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: [0, 1.6, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      />
      {/* Horizontal light streak */}
      <motion.div
        aria-hidden="true"
        className="absolute"
        style={{ width: "70vw", height: 2, top: "50%", left: "15%", background: "linear-gradient(90deg, transparent, rgba(255,140,70,0.8), transparent)" }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Logo through a mask, gaining an orange glow */}
      <div className="relative overflow-hidden" style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
        <motion.p
          className="font-display font-black"
          style={{ fontSize: "clamp(2.2rem, 8vw, 5rem)", letterSpacing: "-0.03em" }}
          initial={{ y: "115%", filter: "blur(6px)" }}
          animate={{ y: 0, filter: "blur(0px)", textShadow: ["0 0 0 rgba(255,106,26,0)", "0 0 34px rgba(255,106,26,0.45)"] }}
          transition={{ duration: 1.05, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          Penny<span style={{ color: "#FF6A1A" }}> Perks</span>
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
      onMouseEnter={() => setOpen(true)}
      data-cursor="OPEN"
    >
      <button
        type="button"
        className="flex w-full items-center gap-5 p-6 md:p-7 text-left"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span
          className="font-mono text-xl transition-all duration-500"
          style={{ color: open ? "#FF6A1A" : "#6b6b6b", transform: open ? "translateX(6px)" : "none" }}
        >
          {s.no}
        </span>
        <span className="font-display text-2xl md:text-3xl font-black flex-1">{s.title}</span>
        <ChevronDown
          size={20} aria-hidden
          style={{ color: "#FF6A1A", transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)", transform: open ? "rotate(180deg)" : "none" }}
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
          <p className="px-6 md:px-7 pb-7 max-w-3xl leading-relaxed" style={{ color: "#A3A09A", paddingLeft: "calc(1.5rem + 44px)" }}>
            {s.text}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const reduced = usePrefersReducedMotion();
  const [introDone, setIntroDone] = useState(
    () => reduced || (typeof sessionStorage !== "undefined" && sessionStorage.getItem("pp_intro") === "1")
  );
  const heroRef = useRef(null);
  const statementRef = useRef(null);
  const mockRef = useRef(null);
  const mockInnerRef = useRef(null);
  const headRef = useRef(null);
  const spotRef = useRef(null);
  const kineticRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);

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
      if (statementRef.current) {
        gsap.fromTo(
          statementRef.current,
          { scale: 0.92, opacity: 0.35 },
          {
            scale: 1, opacity: 1, ease: "none",
            scrollTrigger: { trigger: statementRef.current, start: "top 82%", end: "top 38%", scrub: 0.6 },
          }
        );
      }
      if (mockRef.current) {
        gsap.to(mockRef.current, {
          y: -56, ease: "none",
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
      headX?.(nx * -16);
      headY?.(ny * -10);
      mockRY?.(nx * 10);
      mockRX?.(ny * -7);
      mockX?.(nx * 20);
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

  /* Pinned horizontal product story (desktop) + kinetic backdrop drift. */
  useEffect(() => {
    if (reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const section = pinRef.current;
      const track = trackRef.current;
      let tween;
      if (section && track) {
        const dist = () => Math.max(0, track.scrollWidth - section.clientWidth);
        tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top+=72",
            end: () => `+=${dist()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }
      return () => {
        tween?.scrollTrigger?.kill();
        tween?.kill();
        if (track) gsap.set(track, { x: 0 });
      };
    });
    return () => mm.revert();
  }, [reduced]);

  useEffect(() => {
    if (reduced || !kineticRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        kineticRef.current,
        { xPercent: 4 },
        {
          xPercent: -16, ease: "none",
          scrollTrigger: { trigger: kineticRef.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        }
      );
    });
    return () => ctx.revert();
  }, [reduced]);

  const headlineWords = ["Run", "your", "business.", "Not", "your", "billing."];

  return (
    <>
      <Seo
        title="Penny Perks — Run your business. Not your billing."
        description="Penny Perks builds simple, affordable software that works offline and is set up in a day, starting with a restaurant POS already live in outlets across Tamil Nadu."
      />
      <AnimatePresence>{!introDone && <IntroOverlay onFinish={finishIntro} />}</AnimatePresence>

      {/* HERO */}
      <section ref={heroRef} className="spotlight spotlight-animated relative overflow-hidden px-5 pt-36 pb-16 md:pt-44 md:pb-24">
        <Hero3D />
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 rounded-full"
          style={{
            width: 640, height: 640, opacity: 0,
            background: "radial-gradient(circle, rgba(255,106,26,0.20) 0%, rgba(255,106,26,0.06) 42%, transparent 68%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div ref={headRef} style={{ willChange: "transform" }}>
            <span className="badge badge-brand hero-fade inline-block">StartupTN-registered startup</span>
            <p className="font-serif italic text-2xl md:text-3xl mt-6 hero-fade" style={{ color: "#FF8A4A" }}>
              not just a billing app —
            </p>
            <h1
              aria-label="Run your business. Not your billing."
              className="font-display font-black leading-[0.95] tracking-tight text-5xl md:text-7xl xl:text-8xl mt-2"
            >
              {headlineWords.map((w, i) => (
                <span key={i} aria-hidden="true" style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom", paddingBottom: "0.09em", marginBottom: "-0.09em", marginRight: "0.22em" }}>
                  <span className="hero-word inline-block" style={i >= 3 ? { color: "#FF6A1A" } : undefined}>
                    {w}
                  </span>
                </span>
              ))}
            </h1>
            <p className="eyebrow mt-6 hero-sub">Software for Indian restaurants and campuses</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed hero-sub" style={{ color: "#A3A09A" }}>
              Penny Perks builds simple, affordable software that works offline and is set up in a day,
              starting with a restaurant POS already live in outlets across Tamil Nadu.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="hero-cta inline-block">
                <Magnetic>
                  <Link to="/contact" className="btn-primary">
                    Book a free demo <ArrowRight size={16} aria-hidden />
                  </Link>
                </Magnetic>
              </span>
              <span className="hero-cta inline-block">
                <Magnetic>
                  <Link to="/products" className="btn-ghost">Explore products</Link>
                </Magnetic>
              </span>
            </div>
          </div>
          <div ref={mockRef} className="hero-mock relative" style={{ perspective: 1200 }}>
            <div ref={mockInnerRef} style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
              <PosMockup />
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-16 flex max-w-7xl items-center gap-3" aria-hidden="true" style={{ color: "#A3A09A" }}>
          <span className="relative block h-9 w-5 rounded-full" style={{ border: "1px solid #3a3a3a" }}>
            <span className="scroll-dot absolute left-1/2 top-1.5 block h-1.5 w-1.5 -translate-x-1/2 rounded-full" style={{ background: "#FF6A1A" }} />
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
        <div className="marquee font-mono text-sm tracking-widest" style={{ color: "#FF8A4A" }}>
          {[0, 1].map((dup) => (
            <span key={dup} className="flex gap-10 shrink-0" aria-hidden={dup === 1}>
              {["OFFLINE-FIRST BILLING", "KOT AUTO-PRINT", "WAITER PHONE ORDERS", "SWIGGY + ZOMATO IN ONE SCREEN", "GST-READY REPORTS", "ENGLISH + TAMIL"].map((t) => (
                <span key={t} className="shrink-0">{t} <span style={{ color: "#F5F3EE" }}>•</span></span>
              ))}
            </span>
          ))}
        </div>
        <div className="marquee marquee-slow marquee-reverse mt-4 font-display font-bold" style={{ color: "#3f3f3f" }}>
          {[0, 1].map((dup) => (
            <span key={dup} className="flex gap-10 shrink-0" aria-hidden={dup === 1}>
              {["StartupTN", "MongoDB for Startups", "Auth0 for Startups", "Notion for Startups", "Zoho for MSME", "Udyam MSME"].map((t) => (
                <span key={t} className="shrink-0 uppercase tracking-wide">{t} — supported by&nbsp;&nbsp;</span>
              ))}
            </span>
          ))}
        </div>
      </section>

      {/* STATEMENT — scrubbed scale/opacity */}
      <section className="px-5 py-24 md:py-32">
        <p ref={statementRef} className="mx-auto max-w-5xl text-center font-display font-black tracking-tight text-4xl leading-tight md:text-6xl" style={{ willChange: "transform, opacity" }}>
          Built for the counter, <span style={{ color: "#FF6A1A" }}>the kitchen</span> and the classroom.
        </p>
      </section>

      {/* STATS */}
      <section className="relative overflow-hidden px-5 pb-24">
        <p
          ref={kineticRef}
          aria-hidden="true"
          className="kinetic-outline pointer-events-none absolute left-0 top-6 whitespace-nowrap font-display font-black"
          style={{ fontSize: "clamp(5rem, 14vw, 12rem)", letterSpacing: "-0.02em", lineHeight: 1, willChange: "transform" }}
        >
          PENNY PERKS • OFFLINE-FIRST •
        </p>
        <div className="relative mx-auto grid max-w-7xl gap-8 pt-28 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal><StatCounter value={5} label="restaurant outlets running Penny Perks POS" /></Reveal>
          <Reveal>
            <StatCounter value={1} label="day typical setup time" footnote="Typical setup time — confirm scheduling for your outlet." />
          </Reveal>
          <Reveal><StatCounter value={100} suffix="%" label="offline-capable billing" /></Reveal>
          <Reveal><StatCounter value={9} label="engineers on the team" /></Reveal>
        </div>
      </section>

      {/* PRODUCTS — pinned horizontal story on desktop, stacked on mobile */}
      <section ref={pinRef} className="overflow-hidden px-0 pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5">
          <SectionHeading serifLead="what we build — scroll on desktop —" title="Products" />
        </div>
        <div
          ref={trackRef}
          className="flex flex-col gap-6 px-5 lg:flex-row lg:w-max lg:items-stretch"
          style={{ paddingLeft: "max(1.25rem, calc((100vw - 80rem) / 2))", paddingRight: "6vw" }}
        >
            <Reveal className="lg:shrink-0" >
              <div className="lg:w-[560px] h-full">
              <Tilt>
                <Link to="/products/pos" className="card block p-8 h-full" data-cursor="EXPLORE">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm" style={{ color: "#FF6A1A" }}>01</span>
                    <span className="badge badge-brand">{POS.badge}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-black mt-5">{POS.name}</h3>
                  <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{POS.tagline}</p>
                  <p className="mt-4 text-sm font-mono" style={{ color: "#FF8A4A" }}>{POS.keywords}</p>
                  <div className="mt-6"><PosMockup compact /></div>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                    See it in action <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </Tilt>
              </div>
            </Reveal>
            <Reveal className="lg:shrink-0">
              <div className="lg:w-[560px] h-full">
              <Tilt>
                <Link to="/products/lms" className="card block p-8 h-full" data-cursor="EXPLORE">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm" style={{ color: "#FF6A1A" }}>02</span>
                    <span className="badge">{LMS.badge}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-black mt-5">{LMS.name}</h3>
                  <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{LMS.tagline}</p>
                  <ul className="mt-6 space-y-2" style={{ color: "#C9C6BF" }}>
                    {LMS.features.slice(0, 4).map((f) => (
                      <li key={f}>— {f}</li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                    Join the early access list <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </Tilt>
              </div>
            </Reveal>
            <Reveal className="lg:shrink-0">
              <div className="card p-6 md:p-8 lg:w-[440px] h-full flex flex-col">
                <p className="eyebrow">What&apos;s next at Penny Perks</p>
                <p className="mt-2" style={{ color: "#A3A09A" }}>We&apos;re building more. Be the first to know.</p>
                <div className="mt-5 space-y-4 flex-1">
                  {FUTURE_PRODUCTS.map((name) => (
                    <div key={name} className="rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1" style={{ border: "1px solid #262626", background: "#101010" }}>
                      <Lock className="mx-auto" size={18} style={{ color: "#FF6A1A" }} aria-hidden />
                      <p className="mt-3 font-display font-bold">{name}</p>
                      <p className="badge mt-2">Coming soon</p>
                    </div>
                  ))}
                </div>
                <Link to="/services" className="mt-6 inline-block font-semibold hover:text-[#FF8A4A]" style={{ color: "#C9C6BF" }}>
                  Need custom software? See our services →
                </Link>
              </div>
            </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Why Penny Perks" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title}>
                <Tilt>
                  <div className="card p-6 h-full">
                    <span className="font-mono" style={{ color: "#FF6A1A" }}>0{i + 1}</span>
                    <h3 className="font-display text-xl font-bold mt-3">{w.title}</h3>
                    <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{w.text}</p>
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
            <Link to="/customers" className="font-semibold link-sweep hover:text-[#FF8A4A]">see our customer work</Link>.
          </p>
        </div>
      </section>

      {/* SERVICES — expanding rows */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Services" eyebrow="Alongside our products — hover or tap to expand" />
          <div className="space-y-4">
            {[
              { no: "01", title: "Web platforms", text: "Role-based web applications with payments, reports and email, like psgvg.in — dyslexia screening for schools in Coimbatore." },
              { no: "02", title: "Court display board systems", text: "Cause-list display boards for DRAT and DRT, Chennai — the day's hearings and case status on screens." },
              { no: "03", title: "Custom business software", text: "Billing, booking and approval workflows built for your team, the way you actually work." },
            ].map((s, i) => (
              <Reveal key={s.no}><ServiceRow s={s} index={i} /></Reveal>
            ))}
          </div>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-[#FF8A4A]" style={{ color: "#C9C6BF" }}>
            All services <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="spotlight relative overflow-hidden px-5 pb-8">
        <ParticleBackground />
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <p className="font-serif italic text-2xl" style={{ color: "#FF8A4A" }}>Running a restaurant or a campus?</p>
          <h2 className="font-display font-black tracking-tight text-4xl md:text-6xl mt-3">
            See Penny Perks POS in your restaurant.
          </h2>
          <p className="mt-4 text-lg" style={{ color: "#A3A09A" }}>
            Book a 20-minute demo, free, at your outlet or online.
          </p>
          <Magnetic className="mt-8 inline-block">
            <Link to="/contact" className="btn-primary" style={{ fontSize: "1.05rem", padding: "1rem 2rem" }}>
              Book a free demo <ArrowRight size={18} aria-hidden />
            </Link>
          </Magnetic>
        </Reveal>
      </section>
    </>
  );
}
