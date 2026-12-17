import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, MonitorPlay, Workflow } from "lucide-react";

const SERVICE_ICONS = [Globe, MonitorPlay, Workflow];
import { motion, useInView } from "framer-motion";
import { PhotoFigure, Reveal, Seo, PageHero } from "../components/ui";
import { LayeredPhotos, photoSrcSet, photoWebp } from "../components/AuroraStory";
import { MaskedLines, OverlapComposition, VariableWord } from "../components/Kinetic";
import HorizontalStory from "../components/HorizontalStory";
import { usePrefersReducedMotion } from "../motion/primitives";
import { SERVICES } from "../lib/content";

export default function Services() {
  const reduced = usePrefersReducedMotion();
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, amount: 0.3 });

  return (
    <>
      <Seo title="Services" description="Alongside our products, we design and build custom software for institutions and businesses." />
      <PageHero
        serifLead="alongside our products —"
        title="Services"
        lead="Alongside our products, we design and build custom software for institutions and businesses."
      />
      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[1.65fr_1fr]">
        <div ref={listRef} className="relative space-y-5 pl-8 md:pl-14">
          {/* Connecting line draws through the service sequence */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-8 left-3 top-8 w-[2px] rounded-full md:left-5"
            style={{ background: "linear-gradient(180deg,#D58A80,#C58B83)", transformOrigin: "top", boxShadow: "0 0 10px rgba(213, 138, 128,0.4)" }}
            initial={{ scaleY: reduced ? 1 : 0 }}
            animate={{ scaleY: listInView || reduced ? 1 : 0 }}
            transition={{ duration: reduced ? 0.01 : 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICONS[i] || Globe;
            return (
            <Reveal key={s.no} delay={i * 0.1} dir={i % 2 === 0 ? "left" : "right"}>
              <div className="card card-accent group grid gap-4 p-7 md:grid-cols-[80px_1fr_auto] md:items-center md:p-9">
                <span className="flex flex-col items-start gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5" style={{ background: "rgba(213, 138, 128,0.12)", color: "#D58A80" }} aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-2xl transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#C58B83]" style={{ color: "#D58A80" }}>{s.no}</span>
                </span>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-black">{s.title}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed" style={{ color: "#C4A094" }}>{s.text}</p>
                </div>
                <Link to="/contact" className="btn-ghost" aria-label={`Discuss ${s.title}`}>
                  Talk to us <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
            </Reveal>
            );
          })}
        </div>
        <Reveal dir="right" className="lg:sticky lg:top-28">
          <PhotoFigure
            direction="up"
            parallax={1}
            pattern="zoom"
            src="/images/design-system.jpg"
            alt="A designer's desk with a large monitor showing mobile app designs and flows, colour swatches in Midnight Navy, Ice Blue and Soft Lavender — illustrative photo."
            caption="Designed and built end to end — interfaces shaped around how your team already works."
            imgClassName="aspect-[16/10]"
          />
        </Reveal>
        </div>
      </section>

      {/* SPLIT-SCREEN STORY — the people behind the build, layered photography */}
      <section className="relative overflow-hidden px-5 pb-20" aria-label="Designed, built and supported by the same team">
        <div className="relative mx-auto max-w-7xl">
          <OverlapComposition word="BUILD" tone="dark">
            <h2
              aria-label="Designed, built and supported by the same team."
              className="font-display font-black tracking-tight"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", lineHeight: 1.02 }}
            >
              <MaskedLines
                lines={[
                  "Designed, built,",
                  <span key="svc-built-l2">supported by<VariableWord travel={0}>{"\u00A0the same team."}</VariableWord></span>,
                ]}
              />
            </h2>
          </OverlapComposition>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "#C4A094" }}>
            No hand-offs to an unseen vendor. The engineers who plan your product with you are the
            ones who build it — and who pick up the phone after launch.
          </p>
          <div className="mt-12">
            <LayeredPhotos
              back={{
                src: "/images/photos/services-engineering-800.jpg",
                webpSrc: photoWebp("/images/photos/services-engineering-800"),
                srcSet: photoSrcSet("/images/photos/services-engineering"),
                sizes: "(max-width: 1024px) 100vw, 760px",
                alt: "Two engineers reviewing code together on a laptop in a bright workspace — illustrative photograph.",
                caption: "Illustrative photograph — building together, screens side by side.",
                direction: "left",
                pattern: "mask",
                parallax: 1,
                imgClassName: "aspect-[16/10]",
              }}
              front={{
                src: "/images/photos/about-collaboration-800.jpg",
                webpSrc: photoWebp("/images/photos/about-collaboration-800"),
                srcSet: photoSrcSet("/images/photos/about-collaboration"),
                sizes: "(max-width: 1024px) 100vw, 520px",
                alt: "Hands around printed charts and a tablet during a planning discussion — illustrative photograph.",
                caption: "Illustrative photograph — planning on paper and screen, with the people who will use it.",
                direction: "right",
                pattern: "drift",
                parallax: 1,
                objectPosition: "50% 45%",
                imgClassName: "aspect-[4/3]",
              }}
            />
          </div>
        </div>
      </section>

      {/* Horizontal storytelling — process panels travel sideways as you scroll */}
      <HorizontalStory
        eyebrow="How we work"
        title="Good ideas deserve careful work."
        items={[
          {
            no: "01",
            kicker: "Step one",
            title: "Design",
            metric: "Flows → screens",
            text: "Flows and screens shaped around how your team already works, reviewed with you before a line of code is written.",
            media: (
              <PhotoFigure
                src="/images/design-close.jpg"
                webpSrc="/images/design-close.webp"
                srcSet="/images/design-close-700.jpg 700w, /images/design-close.jpg 1200w"
                sizes="(max-width: 900px) 86vw, 42vw"
                alt="Close-up of a design tool on a large monitor showing mobile app flows and components — illustrative photo."
                direction="left"
                parallax={1}
                pattern="mask"
                loading="eager"
                imgClassName="aspect-[16/10]"
              />
            ),
          },
          {
            no: "02",
            kicker: "Step two",
            title: "Build",
            metric: "Engineered in-house",
            text: "Engineered, tested and shipped by our own team — the same engineers who support it after launch.",
            media: (
              <PhotoFigure
                src="/images/code-build-close.jpg"
                webpSrc="/images/code-build-close.webp"
                srcSet="/images/code-build-close-700.jpg 700w, /images/code-build-close.jpg 1200w"
                sizes="(max-width: 900px) 86vw, 42vw"
                alt="A monitor showing an application interface beside a speaker and notebook on an engineer's desk — illustrative photo."
                direction="up"
                parallax={1}
                pattern="drift"
                loading="eager"
                imgClassName="aspect-[16/10]"
              />
            ),
          },
          {
            no: "03",
            kicker: "Step three",
            title: "Launch & support",
            metric: "Supported locally",
            text: "A working product your team uses every day, with launch help and support from the people who built it.",
            media: (
              <PhotoFigure
                src="/images/product-ship-close.jpg"
                webpSrc="/images/product-ship-close.webp"
                srcSet="/images/product-ship-close-700.jpg 700w, /images/product-ship-close.jpg 1200w"
                sizes="(max-width: 900px) 86vw, 42vw"
                alt="Close-up of a product dashboard showing performance charts and recent activity across screens — illustrative preview."
                direction="right"
                parallax={1}
                pattern="parallax"
                tilt
                loading="eager"
                imgClassName="aspect-[16/10]"
              />
            ),
          },
        ]}
      />

      <section className="px-5 pb-10 text-center">
        <p className="text-lg" style={{ color: "#C4A094" }}>Have a workflow on paper or spreadsheets right now?</p>
        <Link to="/pricing" className="btn-primary mt-5">Request a quote <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </>
  );
}
