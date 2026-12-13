import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import DemoForm from "../components/DemoForm";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";
import AnimatedPosStory from "../components/AnimatedPosStory";
import { usePrefersReducedMotion } from "../motion/primitives";

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  const reduced = usePrefersReducedMotion();
  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-display font-bold">{q}</span>
        <ChevronDown size={18} aria-hidden style={{ color: "#FF7138", flexShrink: 0, transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)", transform: open ? "rotate(180deg)" : "none" }} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="px-5 pb-5 leading-relaxed" style={{ color: "#A3A09A" }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Illustrative LMS preview: books slide into shelves, search types itself. */
function LmsPreview() {
  const reduced = usePrefersReducedMotion();
  const [issued, setIssued] = useState(false);
  const phrase = "books on thermodynamics for 2nd year";
  const [typed, setTyped] = useState(reduced ? phrase : "");
  useEffect(() => {
    if (reduced) return;
    let i = 0;
    let timeout;
    const type = () => {
      i += 1;
      setTyped(phrase.slice(0, i));
      if (i < phrase.length) timeout = setTimeout(type, 55);
      else timeout = setTimeout(() => { i = 0; setTyped(""); type(); }, 3400);
    };
    timeout = setTimeout(type, 500);
    return () => clearTimeout(timeout);
  }, [reduced]);

  const shelves = [
    ["#8a4b1f", "#c96a2b", "#3d5a80", "#6b705c", "#9c6644", "#54442f"],
    ["#3d5a80", "#9c6644", "#b08968", "#6b705c", "#c96a2b", "#7f5539"],
  ];
  return (
    <div className="card p-6 md:p-8" data-cursor="VIEW">
      <p className="eyebrow">Illustrative preview</p>
      <div className="mt-4 rounded-xl px-4 py-3 font-mono text-sm" style={{ background: "#101010", border: "1px solid #2c2c2c" }} aria-label={`Smart search example: ${phrase}`}>
        <span style={{ color: "#FFB18A" }}>⌕</span> {typed}
        <span aria-hidden="true" style={{ color: "#FF7138" }}>|</span>
      </div>
      <p className="mt-2 text-xs" style={{ color: "#A3A09A" }}>Natural-language smart search is in development for Penny Perks LMS (Coming 2027).</p>
      <AnimatePresence>
        {typed === phrase && (
          <motion.ul
            className="mt-4 space-y-2"
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, height: 0 }}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            aria-label="Illustrative search results"
          >
            {["Thermodynamics — Cengel & Boles", "Engineering Thermodynamics — R.K. Rajput", "Fundamentals of Thermodynamics — Moran & Shapiro"].map((t) => (
              <motion.li
                key={t}
                variants={{ hidden: { opacity: 0, y: 14, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1 } }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl px-4 py-3 text-sm flex items-center justify-between gap-3"
                style={{ background: "#202127", border: "1px solid #262626" }}
              >
                <span><strong>{t}</strong><span className="block text-xs" style={{ color: "#A3A09A" }}>Available · Library shelf 4</span></span>
                <span className="badge badge-brand shrink-0">Found</span>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-ghost" style={{ padding: "0.55rem 1.1rem" }} onClick={() => setIssued((v) => !v)} aria-pressed={issued}>
          {issued ? "Return book" : "Issue a book"}
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={issued ? "issued" : "available"}
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="badge badge-brand"
            style={{ fontSize: "0.8rem", padding: "0.4rem 0.8rem" }}
          >
            {issued ? "Issued · due in 14 days" : "Available on shelf"}
          </motion.span>
        </AnimatePresence>
      </div>
      {shelves.map((row, si) => (
        <div key={si} className="mt-6">
          <div className="flex items-end gap-1.5 px-2">
            {row.map((c, bi) => (
              <motion.div
                key={bi}
                initial={reduced ? false : { y: -18, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: bi * 0.08 + si * 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="book-spine rounded-t-sm"
                style={{ background: c, width: 26 + ((bi * 7 + si * 3) % 3) * 6, height: 84 + ((bi * 11) % 4) * 8 }}
                aria-hidden="true"
              />
            ))}
          </div>
          <div style={{ height: 8, background: "#54442f", borderRadius: 3, marginTop: 2 }} aria-hidden="true" />
        </div>
      ))}
      <p className="mt-5 text-sm" style={{ color: "#A3A09A" }}>
        Cataloguing, issue &amp; return with fines, student/staff logins and librarian reports — arriving 2027.
      </p>
    </div>
  );
}
import { FUTURE_PRODUCTS, LMS, POS } from "../lib/content";

export function ProductsIndex() {
  return (
    <>
      <Seo title="Products — POS & LMS" description="Penny Perks POS is live in 5 outlets. Penny Perks LMS for schools and colleges arrives in 2027." />
      <PageHero
        serifLead="simple software, honestly priced —"
        title="Products"
        lead="One product live in real outlets today. One in schools and colleges next. Start with the one your counter or campus needs."
      />
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Link to="/products/pos" className="card block p-8 h-full">
              <span className="badge badge-brand">{POS.badge}</span>
              <h2 className="font-display text-3xl font-black mt-4">{POS.name}</h2>
              <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{POS.tagline}</p>
              <p className="mt-4 font-mono text-sm" style={{ color: "#FFB18A" }}>{POS.keywords}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FFB18A" }}>
                See it in action <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </Reveal>
          <Reveal>
            <Link to="/products/lms" className="card block p-8 h-full">
              <span className="badge">{LMS.badge}</span>
              <h2 className="font-display text-3xl font-black mt-4">{LMS.name}</h2>
              <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{LMS.tagline}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FFB18A" }}>
                Join early access <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mx-auto max-w-7xl mt-16">
          <SectionHeading eyebrow="What's next at Penny Perks" title="We're building more." />
          <p style={{ color: "#A3A09A" }} className="mb-6">Be the first to know.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {FUTURE_PRODUCTS.map((name) => (
              <div key={name} className="card p-6 text-center">
                <Lock className="mx-auto" size={18} style={{ color: "#FF7138" }} aria-hidden />
                <p className="mt-3 font-display font-bold">{name}</p>
                <p className="badge mt-2">Coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const STEP_EXTRAS = [
  "Installed on the outlet's own PC — billing keeps working even with no internet at all.",
  "Waiters take orders from their phones; kitchen order tickets print automatically.",
  "Swiggy and Zomato orders arrive in one screen, with GST-ready reports at day close.",
];

/** Sticky storytelling: the panel stays pinned (desktop) while steps scroll past. */
function PosStickyStory() {
  const [active, setActive] = useState(0);
  const blockRefs = useRef([]);

  useEffect(() => {
    const blocks = blockRefs.current.filter(Boolean);
    if (!blocks.length || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(blocks.indexOf(e.target)); }),
      { rootMargin: "-38% 0px -38% 0px", threshold: 0 }
    );
    blocks.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);

  const step = POS.steps[active];
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="self-start lg:sticky lg:top-28">
        <div className="card flex min-h-[320px] flex-col p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-mono text-6xl font-bold" style={{ color: "#FF7138" }}>0{active + 1}</span>
              <h3 className="font-display text-3xl font-black mt-4">{step.title}</h3>
              <p className="mt-3 leading-relaxed" style={{ color: "#A3A09A" }}>{step.text}</p>
              <p className="mt-3 text-sm leading-relaxed">{STEP_EXTRAS[active]}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-auto flex gap-2 pt-8" aria-hidden="true">
            {POS.steps.map((s, i) => (
              <span key={s.title} className="h-1.5 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= active ? "#FF7138" : "#262626" }} />
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs" style={{ color: "#A3A09A" }}>Illustrative walkthrough of the real setup flow.</p>
      </div>
      <div>
        {POS.steps.map((s, i) => (
          <div
            key={s.title}
            ref={(el) => { blockRefs.current[i] = el; }}
            className="flex min-h-[46vh] items-center py-6 lg:min-h-[72vh]"
          >
            <div
              className="card w-full p-7 transition-colors duration-500"
              style={{ borderColor: i === active ? "rgba(255,113,56,0.7)" : undefined }}
            >
              <span className="font-mono text-2xl" style={{ color: "#FF7138" }}>0{i + 1}</span>
              <h3 className="font-display text-2xl font-bold mt-3">{s.title}</h3>
              <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PosPage() {
  const reduced = usePrefersReducedMotion();
  const showcaseRef = useRef(null);
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      if (showcaseRef.current) {
        gsap.fromTo(
          showcaseRef.current,
          { clipPath: "inset(0 0 100% 0)", y: 48 },
          {
            clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: showcaseRef.current, start: "top 82%", once: true },
          }
        );
      }
    });
    return () => ctx.revert();
  }, [reduced]);
  return (
    <>
      <Seo title="Penny Perks POS — Fast, offline-first billing" description="Offline billing on your outlet PC, waiter phone ordering, automatic KOTs, Swiggy & Zomato in one screen, GST-ready reports. ₹12,000/outlet/year." />
      <PageHero
        eyebrow={POS.badge}
        serifLead="fast, offline-first billing for restaurants —"
        title="Penny Perks POS"
        lead={POS.tagline}
      />
      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2">
          <div ref={showcaseRef}><AnimatedPosStory /></div>
          <Reveal>
            <div className="card p-8">
              <p className="eyebrow">Pricing</p>
              <p className="font-display text-4xl font-black mt-3">₹12,000 <span className="text-base font-semibold" style={{ color: "#A3A09A" }}>per outlet / year</span></p>
              <p className="mt-2 font-mono" style={{ color: "#FFB18A" }}>One-time setup fee: ₹5,000</p>
              <p className="mt-4 leading-relaxed" style={{ color: "#A3A09A" }}>
                Includes updates and support. One clear yearly price, with no per-transaction fees.
              </p>
              <p className="mt-4 text-sm rounded-xl px-4 py-3" style={{ border: "1px solid #333", color: "#C9C6BF" }}>{POS.comingSoon}</p>
              <Link to="/contact" className="btn-primary mt-6">Book a free demo <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Everything the counter needs" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POS.features.map((f) => (
              <Reveal key={f.title}>
                <div className="card p-6 h-full">
                  <h3 className="font-display text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="from install to first bill — scroll through it" title="How it works" />
          <PosStickyStory />
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Questions, answered" />
          <div className="space-y-4">
            {POS.faqs.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading serifLead="see it at your counter —" title="Book a demo" />
          <DemoForm variant="demo" fixedProjectType="Penny Perks POS" />
        </div>
      </section>
    </>
  );
}

export function LmsPage() {
  return (
    <>
      <Seo title="Penny Perks LMS — Coming 2027" description="A modern library system for schools and colleges: cataloguing, issue/return, fines, smart search and librarian reports. Join early access." />
      <PageHero
        eyebrow="Coming 2027"
        serifLead="a modern library system —"
        title="Penny Perks LMS"
        lead={LMS.tagline}
      />
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal><LmsPreview /></Reveal>
        </div>
      </section>
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="card p-8 h-full">
              <h2 className="font-display text-2xl font-black">What it will do</h2>
              <ul className="mt-5 space-y-3" style={{ color: "#C9C6BF" }}>
                {LMS.features.map((f) => (
                  <li key={f} className="flex gap-3"><span style={{ color: "#FF7138" }}>—</span>{f}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm rounded-xl px-4 py-3" style={{ border: "1px solid #333", color: "#C9C6BF" }}>
                {LMS.inDevelopment}
              </p>
              <p className="mt-4" style={{ color: "#A3A09A" }}>{LMS.audience}</p>
              <p className="mt-2 text-sm" style={{ color: "#A3A09A" }}>
                Pricing: per-institution yearly price, to be announced before launch.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-2xl font-black mb-5">Join the early access list</h2>
            <DemoForm variant="lms" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default ProductsIndex;
