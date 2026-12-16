import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe, MonitorPlay, Workflow } from "lucide-react";

const SERVICE_ICONS = [Globe, MonitorPlay, Workflow];
import { motion, useInView } from "framer-motion";
import { PageHero, PhotoFigure, Reveal, Seo } from "../components/ui";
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
            style={{ background: "linear-gradient(180deg,#67D5E8,#A99AFB)", transformOrigin: "top", boxShadow: "0 0 10px rgba(103,213,232,0.4)" }}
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
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5" style={{ background: "rgba(103,213,232,0.12)", color: "#67D5E8" }} aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-2xl transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#A99AFB]" style={{ color: "#67D5E8" }}>{s.no}</span>
                </span>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-black">{s.title}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed" style={{ color: "#8996A8" }}>{s.text}</p>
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
            src="/images/design-system.jpg"
            alt="A designer's desk with a large monitor showing mobile app designs and flows, colour swatches in Midnight Navy, Ice Blue and Soft Lavender — illustrative photo."
            caption="Designed and built end to end — interfaces shaped around how your team already works."
            imgClassName="aspect-[16/10]"
          />
        </Reveal>
        </div>
      </section>
      <section className="px-5 pb-10 text-center">
        <p className="text-lg" style={{ color: "#8996A8" }}>Have a workflow on paper or spreadsheets right now?</p>
        <Link to="/pricing" className="btn-primary mt-5">Request a quote <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </>
  );
}
