import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, MonitorPlay, Workflow } from "lucide-react";

const SERVICE_ICONS = [Globe, MonitorPlay, Workflow];
import { motion, useInView } from "framer-motion";
import { PhotoFigure, Reveal, Seo, PageHero, SectionHeading } from "../components/ui";
import HorizontalStory from "../components/HorizontalStory";
import { usePrefersReducedMotion } from "../motion/primitives";
import { SERVICES } from "../lib/content";

export default function Services() {
  const reduced = usePrefersReducedMotion();
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, amount: 0.3 });

  return (
    <div className="light-page">
      <Seo title="Services" description="Alongside our products, we design and build custom software for institutions and businesses." />
      <PageHero
        tone="light"
        serifLead="alongside our products —"
        title="Services"
        lead="Alongside our products, we design and build custom software for institutions and businesses — web platforms, court display systems and business software shaped around how you already work."
      />

      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <div ref={listRef} className="relative space-y-5 pl-8 md:pl-14">
            {/* Connecting line draws through the service sequence */}
            <motion.div
              aria-hidden="true"
              className="absolute bottom-8 left-3 top-8 w-[2px] rounded-full md:left-5"
              style={{ background: "linear-gradient(180deg,#A8864E,#E0C994)", transformOrigin: "top" }}
              initial={{ scaleY: reduced ? 1 : 0 }}
              animate={{ scaleY: listInView || reduced ? 1 : 0 }}
              transition={{ duration: reduced ? 0.01 : 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICONS[i] || Globe;
              return (
                <Reveal key={s.no} delay={i * 0.1} dir={i % 2 === 0 ? "left" : "right"}>
                  <div className="card card-accent card-light group grid gap-5 p-6 md:grid-cols-[76px_1fr_auto] md:items-center md:p-8">
                    <span className="flex flex-row items-center gap-3 md:flex-col md:items-start">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5"
                        style={{ background: "rgba(197, 164, 109, 0.16)", color: "#8C6D3F" }}
                        aria-hidden="true"
                      >
                        <Icon size={20} />
                      </span>
                      <span className="font-mono text-2xl transition-all duration-500 group-hover:translate-x-1" style={{ color: "#8C6D3F" }}>
                        {s.no}
                      </span>
                    </span>
                    <div>
                      <h2 className="font-display text-2xl md:text-3xl font-black" style={{ color: "#080808" }}>{s.title}</h2>
                      <p className="mt-2 max-w-2xl leading-relaxed" style={{ color: "#625D53" }}>{s.text}</p>
                    </div>
                    <Link to="/contact" className="btn-ghost w-fit justify-self-start md:justify-self-end" aria-label={`Discuss ${s.title}`}>
                      Talk to us <ArrowRight size={15} aria-hidden />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
            <p className="pt-2 text-sm" style={{ color: "#625D53" }}>
              Every engagement starts with your workflow — not a fixed package.
            </p>
          </div>

          <Reveal dir="right">
            <PhotoFigure
              direction="right"
              parallax={1}
              pattern="zoom"
              src="/images/photos/services-engineering.webp"
              webpSrc="/images/photos/services-engineering.webp"
              srcSet="/images/photos/services-engineering-800.webp 800w, /images/photos/services-engineering.webp 1600w"
              sizes="(max-width: 1024px) 100vw, 480px"
              alt="Real photograph of an engineering team collaborating around a table with laptops and code on a screen."
              caption="Real photography — engineering, testing and shipping software together, end to end."
              badge="IN-HOUSE ENGINEERING"
              imgClassName="aspect-[4/3]"
              tilt
            />
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal dir="left">
            <p className="eyebrow">Designed &amp; built end to end</p>
            <SectionHeading
              tone="light"
              title="Interfaces shaped around how your team already works."
            />
            <p className="max-w-xl text-lg leading-relaxed" style={{ color: "#625D53" }}>
              We start by understanding the counter, the classroom or the courtroom — then design clear flows,
              build them in-house and stay close after launch. No hand-offs to an unknown team.
            </p>
            <Link to="/pricing" className="btn-primary mt-7">
              Request a quote <ArrowRight size={16} aria-hidden />
            </Link>
          </Reveal>
          <Reveal dir="right" delay={0.1}>
            <PhotoFigure
              src="/images/design-system.jpg"
              alt="Illustrative photo of a designer's desk with a monitor showing mobile app designs, flows and colour swatches."
              caption="Illustrative photo — design systems, flows and screens reviewed with your team before build."
              badge="ILLUSTRATIVE PHOTO"
              direction="right"
              parallax={1}
              pattern="mask"
              imgClassName="aspect-[16/10]"
            />
          </Reveal>
        </div>
      </section>

      {/* Horizontal storytelling — process panels travel sideways as you scroll */}
      <HorizontalStory
        tone="light"
        eyebrow="How we work"
        serifLead="a clear path —"
        title="From the first idea to a working product"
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

      <section className="px-5 pb-16 pt-4 text-center">
        <p className="text-lg" style={{ color: "#625D53" }}>Have a workflow on paper or spreadsheets right now?</p>
        <Link to="/pricing" className="btn-primary mt-5">Request a quote <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </div>
  );
}
