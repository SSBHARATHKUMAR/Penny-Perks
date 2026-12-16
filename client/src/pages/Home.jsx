import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Lock, ChevronDown, Printer } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { MaskedImageSwap, Reveal, SectionBridge, SectionHeading, Seo, StatCounter } from "../components/ui";
import { PosCinematicScene } from "../components/PosCinematicStory";
import { LmsConceptVisual, PosMiniPanel } from "../components/ProductVisuals";
import { Card } from "../components/Card";
import { FUTURE_PRODUCTS, LMS, POS, WHY } from "../lib/content";
import WorkCarousel from "../components/WorkCarousel";
import SupportMarquee from "../components/SupportMarquee";
import { ItalicEmphasis, MaskedLines, ScrollWord, SplitChars } from "../components/Kinetic";
import { ShowcaseStage } from "../components/ProductShowcase";
import HorizontalStory from "../components/HorizontalStory";
import { usePrefersReducedMotion } from "../motion/primitives";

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
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-5 overflow-hidden"
      style={{ background: "#080808" }}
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
          background: "radial-gradient(circle, rgba(197, 164, 109,0.32) 0%, rgba(197, 164, 109,0.07) 45%, transparent 70%)",
        }}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Brand mark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <picture style={{ display: "block" }} aria-hidden="true">
          <source srcSet="/images/logo-pp.webp" type="image/webp" />
          <img src="/images/logo-pp.png" alt="" width={87} height={80} style={{ height: 80, width: "auto", display: "block" }} />
        </picture>
      </motion.div>
      {/* Wordmark through a mask, gaining a rose glow */}
      <div className="relative overflow-hidden" style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
        <motion.p
          className="font-display font-black"
          style={{ fontSize: "clamp(2.2rem, 8vw, 5rem)", letterSpacing: "-0.03em" }}
          initial={{ opacity: 0, y: 16, scale: 0.97, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", textShadow: ["0 0 0 rgba(197, 164, 109,0)", "0 0 22px rgba(197, 164, 109,0.28)"] }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Penny<span style={{ color: "#C5A46D" }}> Perks</span>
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
      className="card card-accent overflow-hidden"
      style={{ background: "#FFFFFF", borderColor: "#E4DED2" }}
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
          style={{ color: open ? "#8C6D3F" : "#77726A", transform: open ? "translateX(6px)" : "none" }}
        >
          {s.no}
        </span>
        <span className="font-display text-2xl md:text-3xl font-black flex-1" style={{ color: "#080808" }}>{s.title}</span>
        <ChevronDown
          size={20} aria-hidden
          style={{ color: "#C5A46D", transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)", transform: open ? "rotate(180deg)" : "none" }}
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
          <p className="px-6 md:px-7 pb-7 max-w-3xl leading-relaxed" style={{ color: "#625D53", paddingLeft: "calc(1.5rem + 44px)" }}>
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
  const mockScrollRef = useRef(null);
  const mockRef = useRef(null);
  const headRef = useRef(null);
  const glowRef = useRef(null);
  const mouseRef = useRef(null);

  const finishIntro = () => {
    setIntroDone(true);
    try { sessionStorage.setItem("pp_intro", "1"); } catch { /* private mode */ }
  };

  /* Hero entrance timeline (starts after the intro overlay leaves).
     Choreography: gradient appears → label clip reveal → heading lines →
     italic word scales → support copy words → visual clip-path →
     independent layers settle → CTA stagger. */
  useEffect(() => {
    if (!introDone || reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      const bg = heroRef.current?.querySelector(".hero-bg");
      if (bg) {
        tl.fromTo(bg, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 1.25, ease: "power2.out" }, 0);
      }
      tl.fromTo(".hero-fade", { yPercent: 118, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8 }, 0.2)
        .fromTo(".hero-line-inner", { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.12 }, 0.32)
        .fromTo(".hero-italic", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.76)
        .fromTo(".hero-sub-word", { yPercent: 118, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.035, ease: "power3.out" }, 0.8)
        .fromTo(".hero-glow", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.7, ease: "power2.out" }, 0.62)
        .fromTo(".hero-mock", { y: 64, opacity: 0, rotateX: 9, clipPath: "inset(0 0 100% 0)" }, { y: 0, opacity: 1, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: 1.3 }, 0.68)
        .fromTo(".hero-deco", { opacity: 0, x: 34 }, { opacity: 1, x: 0, duration: 1.15, ease: "power2.out" }, 0.9)
        .fromTo(".hero-cta", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.12 }, 1.2);
    }, heroRef);
    return () => ctx.revert();
  }, [introDone, reduced]);

  /* Scroll-scrubbed statement + hero mockup parallax. */
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      if (mockScrollRef.current) {
        // Product starts gently angled/foreshortened and settles flat as you scroll in.
        gsap.fromTo(
          mockScrollRef.current,
          { rotationX: 8, scale: 0.97, y: 28 },
          {
            rotationX: 0, scale: 1, y: 0, ease: "none",
            scrollTrigger: { trigger: heroRef.current, start: "top 90%", end: "top 25%", scrub: 0.8 },
          }
        );
      }
      const recede = heroRef.current?.querySelector(".hero-visual-recede");
      if (recede) {
        // Natural scroll transition: the whole visual recedes slightly as the story takes over.
        gsap.to(recede, {
          y: -30, scale: 0.94, opacity: 0.92, ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
        });
      }
      const deco = heroRef.current?.querySelector(".hero-deco");
      if (deco) {
        gsap.to(deco, {
          y: 26, ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.9 },
        });
      }
      if (headRef.current) {
        // Hero copy gracefully recedes as the story takes over.
        gsap.to(headRef.current, {
          opacity: 0.3, ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.7 },
        });
      }
      if (glowRef.current) {
        // Ambient glow drifts opposite the scene for layered depth on scroll.
        gsap.to(glowRef.current, {
          y: 48, ease: "none",
          scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.9 },
        });
      }
      // Services heading: words settle from taupe to deep plum as it scrolls in.
      const svcWords = gsap.utils.toArray(".svc-word");
      if (svcWords.length) {
        gsap.to(svcWords, {
          color: "#080808", stagger: 0.06, ease: "none",
          scrollTrigger: { trigger: ".svc-heading", start: "top 80%", end: "center 45%", scrub: 0.5 },
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, [reduced]);

  /* Hero pointer parallax on the innermost scene layer (desktop fine-pointer
     only, lerped rAF, direct DOM — separate element from GSAP scrub layers). */
  useEffect(() => {
    if (reduced) return undefined;
    const hero = heroRef.current;
    const el = mouseRef.current;
    if (!hero || !el) return undefined;
    if (!window.matchMedia?.("(min-width: 1024px) and (pointer: fine)").matches) return undefined;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, running = false;
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        raf = requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 14;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 8;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; kick(); };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
      el.style.transform = "";
    };
  }, [reduced]);



  return (
    <>
      <Seo
        title="Penny Perks — Technology that moves business forward."
        description="From smarter restaurant operations to purpose-built digital experiences, we create software that helps businesses work better."
      />
      <AnimatePresence>{!introDone && <IntroOverlay onFinish={finishIntro} />}</AnimatePresence>

      {/* HERO */}
      <section ref={heroRef} className="hero-shell spotlight spotlight-animated relative overflow-hidden px-5 pt-36 pb-16 md:pt-44 md:pb-24 flex flex-col justify-center lg:min-h-[100svh]">
        {/* Living Aurora gradient layer — fades in first, then drifts slowly */}
        <div className="hero-bg hero-aurora" aria-hidden="true" />
        {/* illumination layer (CSS gradient in .spotlight::before) */}
        <div className="relative z-[2] mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div ref={headRef} style={{ willChange: "transform" }}>
            <span className="hero-label-mask">
              <span className="eyebrow hero-fade" style={{ display: "block" }}>Digital experiences · Software · Innovation</span>
            </span>
            <h1
              aria-label="Technology that moves business forward."
              className="font-display leading-[0.98] mt-5"
              style={{ fontSize: "clamp(2.9rem, 6.5vw, 6.4rem)" }}
            >
              <span className="hero-line" aria-hidden="true"><span className="hero-line-inner">Technology</span></span>
              <span className="hero-line" aria-hidden="true"><span className="hero-line-inner">that <em className="hero-italic">moves</em></span></span>
              <span className="hero-line" aria-hidden="true"><span className="hero-line-inner">business forward.</span></span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed hero-sub" style={{ color: "#F6F3EC" }}>
              {"Thoughtful digital products and software experiences built around the way businesses work.".split(" ").map((w, i, arr) => (
                <span key={i} className="hero-sub-mask">
                  <span className="hero-sub-word">{w}{i < arr.length - 1 ? "\u00A0" : ""}</span>
                </span>
              ))}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="hero-cta inline-block">
                <Link to="/products" className="btn-gradient">
                  Explore our products <ArrowRight size={16} aria-hidden />
                </Link>
              </span>
              <span className="hero-cta inline-block">
                <Link to="/contact" className="btn-ghost">Start a project</Link>
              </span>
            </div>
          </div>
          <div className="relative">
            <span className="hero-deco" aria-hidden="true">FLOW</span>
            <div ref={mockRef} className="hero-mock relative z-[1]" style={{ perspective: 1200 }}>
              <div className="hero-visual-recede relative">
                <div
                  ref={glowRef}
                  className="hero-glow pointer-events-none absolute -inset-8 rounded-[40px]"
                  aria-hidden="true"
                  style={{ background: "radial-gradient(55% 55% at 50% 42%, rgba(197, 164, 109,0.20), rgba(214, 183, 125,0.10) 55%, transparent 78%)" }}
                />
                <div ref={mockScrollRef} className="relative" style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
                  <div ref={mouseRef} style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
                    <div className="h-[430px] sm:h-[500px] lg:h-[540px]"><PosCinematicScene finalState /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      <SectionBridge
        from="linear-gradient(135deg,#080808 0%,#171717 55%,#29231A 100%)"
        to="#F6F3EC"
        variant="curve"
      />

            {/* INTRO — pearl editorial section with verified information + stats */}
      <section className="light-section relative overflow-hidden px-5 py-20 md:py-28" style={{ background: "#F6F3EC" }}>
        <ScrollWord tone="dark" className="absolute -right-8 top-6 text-[clamp(7rem,17vw,14rem)]">CRAFT</ScrollWord>
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Who we are</p>
              <h2 aria-label="Built for the way people actually work." className="font-display tracking-tight mt-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.02, color: "#080808" }}>
                <MaskedLines
                  lines={[
                    "Built for the way",
                    <span key="l2">people <ItalicEmphasis tone="light" delay={0.22}>actually</ItalicEmphasis> work.</span>,
                  ]}
                />
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-lg leading-relaxed lg:pt-10" style={{ color: "#625D53" }}>
                We believe good software should simplify everyday tasks, connect people and make complex workflows easier to manage.
              </p>
              <p className="mt-6 font-mono text-xs leading-relaxed" style={{ color: "#77726A" }}>
                REGISTERED WITH STARTUPTN · UDYAM-REGISTERED MSME · SUPPORTED BY STARTUP PROGRAMS FROM MONGODB, AUTH0, NOTION AND ZOHO
              </p>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-8 border-t pt-12 sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: "#DED8CC" }}>
            <Reveal><StatCounter tone="light" value={5} label="restaurant outlets running Penny Perks POS" /></Reveal>
            <Reveal delay={0.08}>
              <StatCounter tone="light" value={1} label="day typical setup time" footnote="Typical setup time — confirm scheduling for your outlet." />
            </Reveal>
            <Reveal delay={0.16}><StatCounter tone="light" value={100} suffix="%" label="offline-capable billing" /></Reveal>
            <Reveal delay={0.24}><StatCounter tone="light" value={9} label="engineers on the team" /></Reveal>
          </div>
        </div>
      </section>

      {/* STARTUP SUPPORT — official program logos */}
      <SupportMarquee />

      <SectionBridge from="#F6F3EC" to="#080808" variant="fade" />

      {/* MARQUEE — technology strip (pause on hover) */}
      <section className="marquee-hover overflow-hidden py-5" style={{ borderBottom: "1px solid #303030" }} aria-label="Technology highlights">
        <div className="marquee marquee-slow font-mono text-sm tracking-widest" style={{ color: "#D6B77D", opacity: 0.85 }}>
          {[0, 1].map((dup) => (
            <span key={dup} className="flex gap-10 shrink-0" aria-hidden={dup === 1}>
              {["OFFLINE-FIRST BILLING", "KOT AUTO-PRINT", "WAITER PHONE ORDERS", "SWIGGY + ZOMATO IN ONE SCREEN", "GST-READY REPORTS", "ENGLISH + TAMIL"].map((t) => (
                <span key={t} className="shrink-0">{t} <span style={{ color: "#F6F3EC" }}>•</span></span>
              ))}
            </span>
          ))}
        </div>
      </section>

      {/* PRODUCT SHOWCASE — alternating editorial rows */}
      <section className="relative overflow-hidden px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-24 md:space-y-32">
          {/* POS — visual reveals first, outlined CONTROL sits behind, ticket layer drifts slower */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={0.18}>
              <p className="eyebrow">01 — Restaurant management</p>
              <h2
                aria-label="Every order. Every table. Under control."
                className="font-display font-black tracking-tight mt-4"
                style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02 }}
              >
                <MaskedLines
                  lines={[
                    "Every order.",
                    "Every table.",
                    <ItalicEmphasis key="control" tone="dark" delay={0.34}>Under control.</ItalicEmphasis>,
                  ]}
                />
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed" style={{ color: "#A6A29A" }}>
                A restaurant billing system designed to simplify daily operations, from offline-first billing and waiter ordering to kitchen ticket printing and GST-ready reporting.
              </p>
              <motion.ul
                className="mt-7 space-y-2.5 text-[0.95rem]"
                style={{ color: "#EDE4D2" }}
                initial={reduced ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={{ show: { transition: { staggerChildren: 0.09 } } }}
              >
                {POS.features.slice(0, 5).map((f) => (
                  <motion.li
                    key={f.title}
                    className="flex items-center gap-2.5"
                    variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(197, 164, 109,0.14)", color: "#C5A46D" }} aria-hidden="true">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {f.title}
                  </motion.li>
                ))}
              </motion.ul>
              <p className="mt-7 font-mono text-sm" style={{ color: "#D6B77D" }}>
                ₹12,000 per outlet per year · ₹5,000 one-time setup
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to="/products/pos" className="btn-primary">
                  Explore POS <ArrowRight size={16} aria-hidden className="card-arrow" />
                </Link>
                <span className="badge badge-brand">{POS.badge}</span>
              </div>
            </Reveal>
            <ShowcaseStage
              word="CONTROL"
              tone="dark"
              floatClassName="bottom-6 -left-4 hidden w-[190px] lg:block"
              secondary={<PosMiniPanel />}
            >
              <Link to="/products/pos" className="pos-showcase-media group relative block overflow-hidden rounded-[22px] transition-transform duration-500 hover:scale-[1.012]" style={{ border: "1px solid #303030" }} aria-label="Explore Penny Perks POS">
                <img
                  src="/images/pos-billing.jpg"
                  alt="Penny Perks POS billing screen on a restaurant counter monitor — menu items, a Table 04 bill with GST and a KOT button — beside a tablet quick-order screen. Illustrative preview."
                  className="block h-[300px] w-full object-cover sm:h-[340px]"
                  loading="lazy"
                  decoding="async"
                />
                <span className="showcase-badge absolute bottom-4 left-4 rounded-full px-3 py-1 text-[0.62rem] font-bold tracking-widest" style={{ background: "rgba(8, 8, 8,0.78)", color: "#C5A46D", border: "1px solid rgba(197, 164, 109,0.5)", backdropFilter: "blur(6px)" }}>
                  ILLUSTRATIVE PREVIEW
                </span>
              </Link>
            </ShowcaseStage>
          </div>

          {/* LMS — concept visual leads, panels stagger, outlined LEARN behind */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={0.18}>
              <p className="eyebrow" style={{ color: "#D6B77D" }}>02 — Coming 2027</p>
              <h2
                aria-label="Bring your library into a smarter era."
                className="font-display font-black tracking-tight mt-4"
                style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02 }}
              >
                <MaskedLines
                  lines={[
                    "Bring your library",
                    <span key="lms-l2">into a <span className="highlight-sweep" style={{ color: "#D6B77D" }}>smarter era.</span></span>,
                  ]}
                />
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed" style={{ color: "#A6A29A" }}>
                A modern library management experience designed to help educational institutions organize resources and simplify library operations.
              </p>
              <motion.ul
                className="mt-7 space-y-2.5 text-[0.95rem]"
                style={{ color: "#EDE4D2" }}
                initial={reduced ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={{ show: { transition: { staggerChildren: 0.09 } } }}
              >
                {LMS.features.slice(0, 5).map((f) => (
                  <motion.li
                    key={f}
                    className="flex items-center gap-2.5"
                    variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(214, 183, 125,0.14)", color: "#D6B77D" }} aria-hidden="true">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {f}
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-7">
                <Link to="/products/lms" className="btn-ghost">
                  Join the early access list <ArrowRight size={16} aria-hidden className="card-arrow" />
                </Link>
              </div>
            </Reveal>
            <ShowcaseStage word="LEARN" tone="dark" reverse className="lg:order-first">
              <Link to="/products/lms" className="block transition-transform duration-500 hover:scale-[1.012]" aria-label="Join the Penny Perks LMS early access list">
                <LmsConceptVisual />
              </Link>
            </ShowcaseStage>
          </div>

          {/* What's next */}
          <Reveal>
            <div className="card card-static p-6 md:p-8">
              <p className="eyebrow">What&apos;s next at Penny Perks</p>
              <p className="mt-2" style={{ color: "#A6A29A" }}>We&apos;re building more. Be the first to know.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {FUTURE_PRODUCTS.map((name) => (
                  <div key={name} className="rounded-2xl p-5 text-center transition-transform duration-300 hover:-translate-y-1" style={{ border: "1px solid #303030", background: "#080808" }}>
                    <Lock className="mx-auto" size={18} style={{ color: "#C5A46D" }} aria-hidden />
                    <p className="mt-3 font-display font-bold">{name}</p>
                    <p className="badge mt-2">Coming soon</p>
                  </div>
                ))}
              </div>
              <Link to="/services" className="btn-text mt-6">
                Need custom software? See our services <ArrowRight size={15} aria-hidden className="card-arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISUAL TRANSITION — one connected setup, mask-wiping between related previews */}
      <section className="px-5 pb-20 md:pb-24" aria-label="One connected setup across counter, kitchen and phone screens">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <MaskedImageSwap
              src="/images/home-transition.jpg"
              webpSrc="/images/home-transition.webp"
              srcSet="/images/home-transition-700.jpg 700w, /images/home-transition.jpg 1200w"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
              alt="Wide view of the same order workflow across a counter monitor, tablets and phones on a dark desk — illustrative preview."
              revealSrc="/images/order-analytics.jpg"
              revealAlt="Order board and analytics screens across a counter monitor, tablets and phones — illustrative preview."
              caption="One connected setup — counter, kitchen and phone views of the same order, in sync."
              badge="ILLUSTRATIVE PREVIEW"
              imgClassName="aspect-[16/10] md:aspect-[21/9]"
              objectPosition="50% 35%"
            />
          </Reveal>
        </div>
      </section>

      <SectionBridge from="#080808" to="#F6F3EC" variant="curve" />

      {/* SERVICES — pearl light section, expanding white rows */}
      <section className="light-section relative overflow-hidden px-5 py-20 md:py-28" style={{ background: "#F6F3EC" }}>
        <ScrollWord tone="dark" className="absolute -left-6 bottom-4 text-[clamp(7rem,17vw,14rem)]">BUILD</ScrollWord>
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <p className="eyebrow">03 — Services</p>
            <h2 aria-label="From the first idea to the finished product." className="svc-heading font-display tracking-tight mt-4" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02 }}>
              {["From", "the", "first", "idea"].map((w) => (
                <span key={w} className="svc-word" aria-hidden="true" style={{ color: "#A6A29A" }}>{w} </span>
              ))}
              <br aria-hidden="true" />
              {["to", "the", "finished", "product."].map((w) => (
                <span key={w} className="svc-word" aria-hidden="true" style={{ color: "#A6A29A" }}>{w} </span>
              ))}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed" style={{ color: "#625D53" }}>
              Alongside our products, we design and build custom software for institutions and businesses — web platforms, court display systems and business software shaped around how you already work.
            </p>
            <Link to="/services" className="btn-secondary mt-7">
              All services <ArrowRight size={16} aria-hidden className="card-arrow" />
            </Link>
          </div>
          <div className="space-y-4">
            {[
              { no: "01", title: "Web platforms", text: "Role-based web applications with payments, reports and email, like psgvg.in — dyslexia screening for schools in Coimbatore." },
              { no: "02", title: "Court display board systems", text: "Cause-list display boards for DRAT and DRT, Chennai — the day's hearings and case status on screens." },
              { no: "03", title: "Custom business software", text: "Billing, booking and approval workflows built for your team, the way you actually work." },
            ].map((s, i) => (
              <Reveal key={s.no} delay={i * 0.1}><ServiceRow s={s} index={i} /></Reveal>
            ))}
            <p className="pt-3 text-sm md:hidden" style={{ color: "#625D53" }}>Hover or tap a service to expand it.</p>
          </div>
        </div>
      </section>

      <SectionBridge from="#F6F3EC" to="#080808" variant="curve" />

      {/* HORIZONTAL STORY — one workflow across counter, phone and kitchen */}
      <HorizontalStory
        eyebrow="04 — One system"
        title="One experience. Different ways to work."
        footerNote="The same order flows from the waiter's phone to the kitchen display to the bill — on every device, in sync."
        items={[
          {
            no: "01",
            title: "At the counter",
            metric: "Offline-first",
            text: "Billing keeps moving offline, with GST-ready reports at day close.",
            media: (
              <div className="exp-media exp-counter relative h-[200px] overflow-hidden">
                <img
                  src="/images/order-analytics.jpg"
                  alt="Order board and analytics screens across a counter monitor, tablets and phones — illustrative preview."
                  className="absolute inset-0 h-full w-full object-cover"
                  decoding="async"
                />
              </div>
            ),
          },
          {
            no: "02",
            title: "In the waiter's hand",
            metric: "Table-side",
            text: "Orders taken at the table, sent in seconds — no running back to the counter.",
            media: (
              <div className="exp-media exp-waiter relative h-[200px] overflow-hidden">
                <img
                  src="/images/phones-ordering.jpg"
                  alt="Smartphones showing food ordering, activity and analytics screens — illustrative preview of phone-based ordering."
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  decoding="async"
                />
              </div>
            ),
          },
          {
            no: "03",
            title: "In the kitchen",
            metric: "Auto KOT",
            text: "Tickets print automatically and move from preparing to ready, in view of the team.",
            media: (
              <div
                className="relative flex h-[200px] items-end justify-center overflow-hidden"
                style={{ background: "radial-gradient(120% 100% at 50% 0%, #A8864E 0%, #1B1B1B 44%, #080808 100%)" }}
                aria-hidden="true"
              >
                <div className="absolute inset-x-4 top-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="font-mono text-[0.55rem] font-bold tracking-[0.18em]" style={{ color: "#E0C994" }}>
                    KITCHEN DISPLAY · LIVE
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[0.55rem] tracking-[0.12em]" style={{ color: "#A6A29A" }}>
                    <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "#C5A46D" }} /> KOT #1042
                  </span>
                </div>
                <div className="w-[76%] max-w-[236px] translate-y-4 rounded-t-xl border p-1.5" style={{ background: "#111111", borderColor: "#4A4033", boxShadow: "0 18px 30px rgba(0,0,0,0.5)" }}>
                  <div className="rounded-t-lg px-3 pb-5 pt-3" style={{ background: "#1B1B1B" }}>
                    <p className="k-line flex items-center gap-1.5 text-[0.6rem] font-bold tracking-widest" style={{ color: "#D6B77D" }}>
                      <Printer size={11} /> KITCHEN · TABLE 4
                    </p>
                    <div className="mt-2 space-y-1.5 font-mono text-[0.66rem]" style={{ color: "#F6F3EC" }}>
                      <p className="k-line k-line-2 flex justify-between"><span>1× Masala Dosa</span><span style={{ color: "#A6A29A" }}>—</span></p>
                      <p className="k-line k-line-3 flex justify-between"><span>1× Filter Coffee</span><span style={{ color: "#A6A29A" }}>—</span></p>
                      <p className="k-line k-line-3 flex justify-between"><span>1× Pongal</span><span style={{ color: "#A6A29A" }}>—</span></p>
                    </div>
                    <span className="k-ready mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.62rem] font-bold" style={{ background: "#C5A46D", color: "#080808" }}>
                      <Check size={10} strokeWidth={3} /> Ready
                    </span>
                  </div>
                </div>
              </div>
            ),
          },
          {
            no: "04",
            title: "At day close",
            metric: "GST-ready",
            text: "Sales and orders roll up into reports that make day close simpler to review.",
            media: (
              <div className="exp-media relative h-[200px] overflow-hidden">
                <img
                  src="/images/dashboard-devices.jpg"
                  alt="Sales dashboard with revenue charts and product performance shown across a monitor, tablet and phone — illustrative preview."
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  decoding="async"
                />
              </div>
            ),
          },
        ]}
      />

      <SectionBridge from="#080808" to="#F6F3EC" variant="curve" />

{/* WHY — pearl light section, white cards */}
      <section className="light-section px-5 py-20 md:py-24" style={{ background: "#F6F3EC" }}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow">05 — Why Penny Perks</p>
            <h2 className="font-display font-black tracking-tight mt-4" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02, color: "#080808" }}>
              Technology should solve problems.<br /><ItalicEmphasis tone="light" delay={0.15}>Not create more.</ItalicEmphasis>
            </h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: "#625D53" }}>
              We build with our users — at their counters and in their classrooms — software that is simple, affordable and built for how Indian businesses actually work.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Card key={w.title} delay={i * 0.08} direction={i % 2 === 0 ? "left" : "right"} staticCard className="p-6" style={{ background: "#FFFFFF", borderColor: "#E4DED2" }}>
                <span className="font-mono" style={{ color: "#8C6D3F" }}>0{i + 1}</span>
                <h3 className="font-display text-xl font-bold mt-3" style={{ color: "#080808" }}>{w.title}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: "#625D53" }}>{w.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <SectionBridge from="#F6F3EC" to="#080808" variant="slant" />

      {/* FEATURED WORK — draggable carousel */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="our work — drag to explore" title="Made for real counters and classrooms" />
          <WorkCarousel />
          <p className="mt-6 text-sm" style={{ color: "#A6A29A" }}>
            Restaurant owner stories and logos are published with written permission —{" "}
            <Link to="/customers" className="btn-text">see our customer work</Link>.
          </p>
        </div>
      </section>

      {/* CAREERS TEASER */}
      <section className="px-5 pb-20 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid gap-10 rounded-[28px] p-8 md:p-12 lg:grid-cols-2 lg:gap-16" style={{ background: "linear-gradient(135deg,#1B1B1B,#080808 60%)", border: "1px solid #303030" }}>
              <div>
                <p className="eyebrow">06 — Careers</p>
                <h2 className="font-display font-black tracking-tight mt-4" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.02 }}>
                  Good ideas need<br /><ItalicEmphasis tone="dark" delay={0.2}>great people.</ItalicEmphasis>
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed" style={{ color: "#A6A29A" }}>
                  Interested in building useful technology and solving real-world problems? Explore opportunities to grow with Penny Perks.
                </p>
                <Link to="/careers" className="btn-primary mt-7">
                  Explore opportunities <ArrowRight size={16} aria-hidden className="card-arrow" />
                </Link>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest" style={{ color: "#A6A29A" }}>INTERNSHIP AREAS</p>
                <ul className="mt-4 space-y-3">
                  {[
                    ["Software Engineering Intern", "Full-stack — real users from day one"],
                    ["Sales & Customer Success Intern", "Talk to customers, own the outcome"],
                    ["Design Intern", "Interfaces people actually enjoy using"],
                  ].map(([t, d]) => (
                    <li key={t} className="flex items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-colors duration-300 hover:bg-white/5" style={{ border: "1px solid #303030" }}>
                      <span>
                        <span className="block font-display font-bold">{t}</span>
                        <span className="mt-0.5 block text-sm" style={{ color: "#A6A29A" }}>{d}</span>
                      </span>
                      <ArrowRight size={17} aria-hidden style={{ color: "#C5A46D" }} className="shrink-0" />
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs" style={{ color: "#A6A29A" }}>Current openings and stipend details are listed on the Careers page.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA — living Aurora gradient */}
      <section
        className="aurora-living spotlight relative overflow-hidden px-5 py-24 md:py-32"
      >
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <p className="font-mono text-xs font-bold tracking-[0.2em]" style={{ color: "#EDE4D2" }}>START A PROJECT</p>
          <h2 aria-label="Have an idea? Let's make it real." className="font-display tracking-tight text-4xl md:text-6xl mt-4" style={{ color: "#F6F3EC" }}>
            <SplitChars text="Have an idea?" />
            <br aria-hidden="true" />
            <SplitChars text="Let's make it real." delay={0.22} />
          </h2>
          <p className="mt-5 text-lg" style={{ color: "#F6F3EC" }}>
            Tell us what you&apos;re looking to build. Let&apos;s explore how the right technology can help.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="btn-dark"
              style={{ fontSize: "1.05rem", padding: "1rem 2rem" }}
            >
              Start a conversation <ArrowRight size={18} aria-hidden />
            </Link>
            <Link to="/customers" className="btn-secondary" style={{ fontSize: "1.05rem", padding: "1rem 2rem" }}>
              Explore our work
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
