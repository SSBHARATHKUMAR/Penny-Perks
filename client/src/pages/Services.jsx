import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { PageHero, Reveal, Seo } from "../components/ui";
import { Tilt, usePrefersReducedMotion } from "../motion/primitives";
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
        <div ref={listRef} className="relative mx-auto max-w-6xl space-y-5 pl-8 md:pl-14">
          {/* Connecting line draws through the service sequence */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-8 left-3 top-8 w-[2px] rounded-full md:left-5"
            style={{ background: "linear-gradient(180deg,#FF7138,#FFB18A)", transformOrigin: "top", boxShadow: "0 0 10px rgba(255,113,56,0.4)" }}
            initial={{ scaleY: reduced ? 1 : 0 }}
            animate={{ scaleY: listInView || reduced ? 1 : 0 }}
            transition={{ duration: reduced ? 0.01 : 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          {SERVICES.map((s) => (
            <Reveal key={s.no}>
              <Tilt>
              <div className="card group grid gap-4 p-7 md:grid-cols-[80px_1fr_auto] md:items-center md:p-9">
                <span className="font-mono text-2xl transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#FFB18A]" style={{ color: "#FF7138" }}>{s.no}</span>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-black">{s.title}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed" style={{ color: "#A3A09A" }}>{s.text}</p>
                </div>
                <Link to="/contact" className="btn-ghost" aria-label={`Discuss ${s.title}`}>
                  Talk to us <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="px-5 pb-10 text-center">
        <p className="text-lg" style={{ color: "#A3A09A" }}>Have a workflow on paper or spreadsheets right now?</p>
        <Link to="/pricing" className="btn-primary mt-5">Request a quote <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </>
  );
}
