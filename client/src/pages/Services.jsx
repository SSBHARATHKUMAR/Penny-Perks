import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, Reveal, Seo } from "../components/ui";
import { Tilt } from "../motion/primitives";
import { SERVICES } from "../lib/content";

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Alongside our products, we design and build custom software for institutions and businesses." />
      <PageHero
        serifLead="alongside our products —"
        title="Services"
        lead="Alongside our products, we design and build custom software for institutions and businesses."
      />
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-6xl space-y-5">
          {SERVICES.map((s) => (
            <Reveal key={s.no}>
              <Tilt>
              <div className="card group grid gap-4 p-7 md:grid-cols-[80px_1fr_auto] md:items-center md:p-9" data-cursor="OPEN">
                <span className="font-mono text-2xl transition-all duration-500 group-hover:translate-x-2 group-hover:text-[#FF8A4A]" style={{ color: "#FF6A1A" }}>{s.no}</span>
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
