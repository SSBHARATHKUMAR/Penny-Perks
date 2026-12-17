import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import DemoForm from "../components/DemoForm";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PageHero, PhotoFigure, Reveal, SectionBridge, SectionHeading, Seo } from "../components/ui";
import { ItalicEmphasis, MaskedLines, OutlineToSolid, OutlinedWord } from "../components/Kinetic";
import { LayeredPhotos, photoSrcSet, photoWebp } from "../components/AuroraStory";
import PosCinematicStory from "../components/PosCinematicStory";
import { Card, ProductCard } from "../components/Card";
import { LmsConceptVisual, PosBillingVisual } from "../components/ProductVisuals";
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
        <ChevronDown size={18} aria-hidden style={{ color: "#3B82F6", flexShrink: 0, transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)", transform: open ? "rotate(180deg)" : "none" }} />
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
            <p className="px-5 pb-5 leading-relaxed" style={{ color: "#94A3B8" }}>{a}</p>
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
    ["#2563EB", "#3B82F6", "#93C5FD", "#94A3B8", "#BFDBFE", "#CBD5E1"],
    ["#60A5FA", "#93C5FD", "#BFDBFE", "#3B82F6", "#2563EB", "#94A3B8"],
  ];
  return (
    <div className="card min-w-0 max-w-full p-6 md:p-8">
      <p className="eyebrow">Illustrative preview</p>
      <div className="mt-4 rounded-xl px-4 py-3 font-mono text-sm [overflow-wrap:anywhere]" style={{ background: "#F4F7FC", border: "1px solid #D9E2F2", color: "#080B12" }} aria-label={`Smart search example: ${phrase}`}>
        <span style={{ color: "#2563EB" }}>⌕</span> {typed}
        <span aria-hidden="true" style={{ color: "#2563EB" }}>|</span>
      </div>
      <p className="mt-2 text-xs" style={{ color: "#475569" }}>Natural-language smart search is in development for Penny Perks LMS (Coming 2027).</p>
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
                style={{ background: "#F8FAFE", border: "1px solid #D9E2F2", color: "#080B12" }}
              >
                <span><strong>{t}</strong><span className="block text-xs" style={{ color: "#475569" }}>Available · Library shelf 4</span></span>
                <span className="badge badge-brand shrink-0">Found</span>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-primary" style={{ padding: "0.55rem 1.1rem" }} onClick={() => setIssued((v) => !v)} aria-pressed={issued}>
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
          <div style={{ height: 8, background: "#CBD5E1", borderRadius: 3, marginTop: 2 }} aria-hidden="true" />
        </div>
      ))}
      <p className="mt-5 text-sm" style={{ color: "#475569" }}>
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
          <ProductCard
            to="/products/pos"
            badge={POS.badge}
            title={POS.name}
            titleAs="h2"
            tagline={POS.tagline}
            meta={POS.keywords}
            cta="See it in action"
            visual={<PosBillingVisual />}
          />
          <ProductCard
            to="/products/lms"
            badge={LMS.badge}
            badgeBrand={false}
            title={LMS.name}
            titleAs="h2"
            tagline={LMS.tagline}
            cta="Join early access"
            delay={0.1}
            visual={<LmsConceptVisual />}
          />
        </div>

        <div className="mx-auto max-w-7xl mt-16">
          <SectionHeading eyebrow="What's next at Penny Perks" title="We're building more." />
          <p style={{ color: "#94A3B8" }} className="mb-6">Be the first to know.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {FUTURE_PRODUCTS.map((name) => (
              <div key={name} className="card p-6 text-center">
                <Lock className="mx-auto" size={18} style={{ color: "#3B82F6" }} aria-hidden />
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

const POS_CLOSEUPS = [
  {
    src: "/images/pos-screen-close.jpg",
    alt: "Close-up of the Penny Perks POS billing screen: menu items with prices beside a Table 04 bill showing subtotal, CGST, SGST and total, with KOT and Pay & Print actions. Illustrative preview.",
    caption: "Counter billing — menu, Table 04 bill with GST, KOT and Pay & Print in one screen.",
    direction: "left",
    dir: "left",
  },
  {
    src: "/images/pos-tablet-close.jpg",
    alt: "Close-up of a Penny Perks POS quick-order tablet showing menu items, categories and a cart for Table 08. Illustrative preview.",
    caption: "Waiter tablet — quick ordering at the table, sent straight to the kitchen.",
    direction: "up",
    dir: "up",
  },
  {
    src: "/images/pos-kitchen-close.jpg",
    alt: "Close-up of an orders monitor showing table states and order status cards for the kitchen and counter. Illustrative preview.",
    caption: "Kitchen & orders board — table states and order status in one view.",
    direction: "right",
    dir: "right",
  },
];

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
        brand
        titleDelay={0.95}
        eyebrow={POS.badge}
        serifLead="fast, offline-first billing for restaurants —"
        title="Penny Perks POS"
        lead={POS.tagline}
      />
      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2">
          <div ref={showcaseRef}>
            <PhotoFigure
              direction="up"
              parallax={1}
              pattern="drift"
              tilt
              src="/images/dashboard-devices.jpg"
              alt="Sales dashboard with revenue charts and product performance shown across a monitor, tablet and phone — illustrative preview."
              badge="ILLUSTRATIVE PREVIEW"
              caption="Illustrative dashboard preview — daily sales, orders and GST-ready reports in one view, on the outlet's own screens."
              imgClassName="aspect-[16/10]"
            />
          </div>
          <Reveal>
            <div className="card p-8">
              <p className="eyebrow">Pricing</p>
              <p className="font-display text-4xl font-black mt-3">₹12,000 <span className="text-base font-semibold" style={{ color: "#94A3B8" }}>per outlet / year</span></p>
              <p className="mt-2 font-mono" style={{ color: "#60A5FA" }}>One-time setup fee: ₹5,000</p>
              <p className="mt-4 leading-relaxed" style={{ color: "#94A3B8" }}>
                Includes updates and support. One clear yearly price, with no per-transaction fees.
              </p>
              <p className="mt-4 text-sm rounded-xl px-4 py-3" style={{ border: "1px solid #293449", color: "#C3D2E8" }}>{POS.comingSoon}</p>
              <Link to="/contact" className="btn-primary mt-6">Book a free demo <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Everything the counter needs" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POS.features.map((f, i) => (
              <Card key={f.title} delay={i * 0.08} direction="scale" staticCard className="p-6">
                <h3 className="font-display text-xl font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: "#94A3B8" }}>{f.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 pb-20">
        <OutlinedWord tone="dark" className="absolute -right-6 top-2 text-[clamp(7rem,17vw,14rem)]">ORDER</OutlinedWord>
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading eyebrow="Illustrative interface previews" title="Up close: counter, phone and kitchen" />
          <div className="grid gap-6 md:grid-cols-3">
            {POS_CLOSEUPS.map((c, i) => (
              <Reveal key={c.src} delay={i * 0.12} dir={c.dir === "up" ? undefined : c.dir}>
                <PhotoFigure
                  src={c.src}
                  webpSrc={c.src.replace(/\.jpg$/, ".webp")}
                  srcSet={`${c.src.replace(/\.jpg$/, "-700.jpg")} 700w, ${c.src} 1200w`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  alt={c.alt}
                  caption={c.caption}
                  badge="ILLUSTRATIVE PREVIEW"
                  direction={c.direction}
                  parallax={1}
                  pattern={["drift", "zoom", "parallax"][i] || "parallax"}
                  imgClassName="aspect-[4/3]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ON THE FLOOR — real kitchen and counter photography, offset composition */}
      <section className="relative overflow-hidden px-5 pb-20" aria-label="Built for the rush in the kitchen and at the counter">
        <OutlineToSolid
          tone="dark"
          className="absolute -right-4 top-0 hidden font-display font-black md:block"
          style={{ fontSize: "clamp(5rem, 14vw, 11rem)" }}
        >
          RUSH
        </OutlineToSolid>
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <p className="eyebrow">On the floor</p>
            <h2
              aria-label="Built for the rush, ready when it peaks."
              className="font-display font-black tracking-tight mt-4"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02 }}
            >
              <MaskedLines
                lines={[
                  "Built for the rush,",
                  <span key="rush-l2"><ItalicEmphasis tone="dark" delay={0.24}>ready</ItalicEmphasis> when it peaks.</span>,
                ]}
              />
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "#94A3B8" }}>
              The kitchen works from the same order the counter sees — and billing keeps moving
              when the internet does not. This is the room Penny Perks POS was built for.
            </p>
          </Reveal>
          <div className="mt-12 grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PhotoFigure
                src="/images/photos/kitchen-kot-800.jpg"
                webpSrc={photoWebp("/images/photos/kitchen-kot-800")}
                srcSet={photoSrcSet("/images/photos/kitchen-kot")}
                sizes="(max-width: 1024px) 100vw, 760px"
                alt="A chef whisking a sauce at a stainless-steel kitchen pass with order tickets and pans — illustrative photograph."
                caption="Illustrative photograph — the pass at peak service, where the KOT has to be right."
                badge="ILLUSTRATIVE PHOTO"
                direction="left"
                pattern="zoom"
                parallax={1}
                imgClassName="aspect-[16/10]"
              />
            </div>
            <div className="lg:col-span-5 lg:mt-20">
              <PhotoFigure
                src="/images/photos/counter-payment-800.jpg"
                webpSrc={photoWebp("/images/photos/counter-payment-800")}
                srcSet={photoSrcSet("/images/photos/counter-payment")}
                sizes="(max-width: 1024px) 100vw, 520px"
                alt="A card payment being tapped at a white counter terminal — illustrative photograph of a generic payment terminal, not Penny Perks hardware."
                caption="Illustrative photograph — a generic counter terminal at the payment moment; Penny Perks POS runs on your own outlet PC."
                badge="ILLUSTRATIVE PHOTO"
                direction="right"
                pattern="drift"
                parallax={1}
                objectPosition="58% 45%"
                imgClassName="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <PosCinematicStory />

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
      <div className="lms-light" style={{ background: "#F4F7FC", color: "#080B12" }}>
        <PageHero
          light
          eyebrow="Coming 2027"
          serifLead="a modern library system —"
          title="Penny Perks LMS"
          lead={LMS.tagline}
        />
        <section className="px-5 pb-20">
          <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-2">
            <Reveal dir="left" className="min-w-0 lg:sticky lg:top-28">
              <PhotoFigure
                direction="left"
                parallax={1}
                pattern="mask"
                src="/images/lms-dashboard.jpg"
                alt="Penny Perks LMS conceptual preview: a librarian dashboard with book collections, totals and an issue-and-return station, beside a student portal tablet in a library. Planned for 2027."
                badge="CONCEPT PREVIEW · COMING 2027"
                caption="Concept preview of Penny Perks LMS (Coming 2027) — librarian dashboard, book collections and issue & return, designed for schools and colleges."
                imgClassName="aspect-[16/10]"
              />
            </Reveal>
            <Reveal delay={0.1} className="min-w-0"><LmsPreview /></Reveal>
          </div>
        </section>
        <section className="relative overflow-hidden px-5 py-20" style={{ background: "#FFFFFF" }}>
          <OutlinedWord tone="light" className="absolute -left-6 top-16 text-[clamp(7rem,17vw,14rem)]">GROW</OutlinedWord>
          <div className="relative mx-auto max-w-7xl">
            <SectionHeading eyebrow="Concept preview — Coming 2027" title="For students and librarians" />
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal dir="left">
                <PhotoFigure
                  src="/images/lms-catalogue-close.jpg"
                  webpSrc="/images/lms-catalogue-close.webp"
                  srcSet="/images/lms-catalogue-close-700.jpg 700w, /images/lms-catalogue-close.jpg 1200w"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  alt="Close-up of the Penny Perks LMS concept preview: a digital book collection grid with categories and availability labels. Planned for 2027."
                  caption="Book catalogue & collections — search, categories and availability at a glance."
                  badge="CONCEPT PREVIEW · 2027"
                  direction="left"
                  parallax={1}
                  pattern="zoom"
                  imgClassName="aspect-[4/3]"
                />
              </Reveal>
              <Reveal dir="right" delay={0.12}>
                <PhotoFigure
                  src="/images/lms-student-close.jpg"
                  webpSrc="/images/lms-student-close.webp"
                  srcSet="/images/lms-student-close-700.jpg 700w, /images/lms-student-close.jpg 1200w"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  alt="Close-up of the Penny Perks LMS student portal concept preview on a tablet: borrowed books, a return QR code and book details. Planned for 2027."
                  caption="Student portal — borrowed books, due dates and return by QR code."
                  badge="CONCEPT PREVIEW · 2027"
                  direction="right"
                  parallax={1}
                  pattern="drift"
                  tilt
                  imgClassName="aspect-[4/3]"
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* WHERE LEARNING HAPPENS — layered photography, clearly a 2027 concept */}
        <section className="relative overflow-hidden px-5 py-20" aria-label="Learning spaces Penny Perks LMS is being designed for — Coming 2027" style={{ background: "var(--grad-soft)" }}>
          <div className="relative mx-auto max-w-7xl">
            <Reveal>
              <p className="eyebrow">Where learning happens</p>
              <h2
                aria-label="Books, people, calm — the library, without the paperwork tangle."
                className="font-display font-black tracking-tight mt-4"
                style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02, color: "#080B12" }}
              >
                <MaskedLines
                  lines={[
                    "Books, people, calm —",
                    <span key="lms-floor-l2">the library, <ItalicEmphasis tone="light" delay={0.24}>without the tangle.</ItalicEmphasis></span>,
                  ]}
                />
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "#475569" }}>
                Penny Perks LMS is being designed around the real library: students finding books fast,
                and librarians spending less time on registers. <strong style={{ color: "#080B12" }}>Coming 2027.</strong>
              </p>
            </Reveal>
            <div className="mt-12">
              <LayeredPhotos
                back={{
                  src: "/images/photos/students-collaborating-800.jpg",
                  webpSrc: photoWebp("/images/photos/students-collaborating-800"),
                  srcSet: photoSrcSet("/images/photos/students-collaborating"),
                  sizes: "(max-width: 1024px) 100vw, 760px",
                  alt: "Students collaborating around laptops at a table in a learning space — illustrative photograph. Penny Perks LMS is a concept arriving in 2027.",
                  caption: "Illustrative photograph — students learning together; the LMS digital experience is a concept preview, Coming 2027.",
                  badge: "CONCEPT · COMING 2027",
                  direction: "left",
                  pattern: "mask",
                  parallax: 1,
                  imgClassName: "aspect-[16/10]",
                }}
                front={{
                  src: "/images/photos/library-lms-800.jpg",
                  webpSrc: photoWebp("/images/photos/library-lms-800"),
                  srcSet: photoSrcSet("/images/photos/library-lms"),
                  sizes: "(max-width: 1024px) 100vw, 520px",
                  alt: "Wooden library shelves holding rows of hardcover books — illustrative photograph. Penny Perks LMS is a concept arriving in 2027.",
                  caption: "Illustrative photograph — the shelves the catalogue keeps track of. LMS arriving 2027.",
                  badge: "CONCEPT · COMING 2027",
                  direction: "right",
                  pattern: "zoom",
                  parallax: 1,
                  objectPosition: "50% 50%",
                  imgClassName: "aspect-[4/3]",
                }}
              />
            </div>
          </div>
        </section>

        <section className="px-5 py-20 pb-24">
          <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="card p-8 h-full">
                <h2 className="font-display text-2xl font-black">What it will do</h2>
                <ul className="mt-5 space-y-3" style={{ color: "#1E293B" }}>
                  {LMS.features.map((f) => (
                    <li key={f} className="flex gap-3"><span style={{ color: "#2563EB" }}>—</span>{f}</li>
                  ))}
                </ul>
                <p className="mt-6 text-sm rounded-xl px-4 py-3" style={{ border: "1px solid #BFDBFE", background: "#EFF6FF", color: "#1E3A8A" }}>
                  {LMS.inDevelopment}
                </p>
                <p className="mt-4" style={{ color: "#475569" }}>{LMS.audience}</p>
                <p className="mt-2 text-sm" style={{ color: "#475569" }}>
                  Pricing: per-institution yearly price, to be announced before launch.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-2xl font-black mb-5">Join the early access list</h2>
              <div className="lms-form-dark">
                <DemoForm variant="lms" />
              </div>
            </Reveal>
          </div>
        </section>
        <SectionBridge from="#F4F7FC" to="#080B12" />
      </div>
    </>
  );
}

export default ProductsIndex;
