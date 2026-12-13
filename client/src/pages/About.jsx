import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "../motion/primitives";
import { ArrowRight } from "lucide-react";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";
import { MILESTONES, SUPPORTED_BY, VALUES } from "../lib/content";

export default function About() {
  const reduced = usePrefersReducedMotion();
  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.25 });
  return (
    <>
      <Seo title="About" description="Penny Perks builds simple, affordable software for the small restaurants, schools and institutions that big software forgot." />
      <PageHero
        serifLead="built in Tamil Nadu, for India —"
        title="About Penny Perks"
        lead="Our story, mission, vision and the values behind every product we ship."
      />

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Our story" />
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed" style={{ color: "#C9C6BF" }}>
              <p>
                Penny Perks started with a simple observation: the small restaurants, schools and
                institutions around us were running on paper, spreadsheets, or software built for
                someone else. So a team of engineers in Tamil Nadu started building the tools they needed.
              </p>
              <p>
                Our first POS went live in a restaurant in Tamil Nadu. Today it runs in 5 outlets.
                Our team has also built a dyslexia screening platform used by schools in Coimbatore
                and display boards for the DRAT and DRT tribunals in Chennai, and we are now building
                Penny Perks LMS for schools and colleges.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card p-8 h-full">
              <p className="eyebrow">Mission</p>
              <p className="font-display text-2xl font-bold leading-snug mt-4">
                To give every small business and institution in India software that is simple,
                affordable and built for how they actually work.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="card p-8 h-full">
              <p className="eyebrow">Vision</p>
              <p className="font-display text-2xl font-bold leading-snug mt-4">
                To become India&apos;s most trusted AI-native software company for the businesses
                and campuses that big software forgot.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Core values" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title}>
                <div className="card p-6 h-full">
                  <span className="font-mono" style={{ color: "#FF6A1A" }}>0{i + 1}</span>
                  <h3 className="font-display text-xl font-bold mt-3">{v.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="Milestones" />
          <div ref={timelineRef} className="relative" role="list" aria-label="Company milestones timeline">
            {/* Connecting line draws itself as the timeline enters */}
            <motion.div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full"
              style={{ background: "linear-gradient(180deg,#FF6A1A,#FF9A5A)", transformOrigin: "top", boxShadow: "0 0 12px rgba(255,106,26,0.5)" }}
              initial={{ scaleY: reduced ? 1 : 0 }}
              animate={{ scaleY: timelineInView || reduced ? 1 : 0 }}
              transition={{ duration: reduced ? 0.01 : 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="space-y-6">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.what}
                  role="listitem"
                  className="relative flex gap-5 pl-0"
                  initial={reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                  animate={timelineInView || reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
                  transition={{ duration: 0.55, delay: reduced ? 0 : i * 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-1.5 h-4 w-4 shrink-0 rounded-full"
                    style={{ background: "#0E0E0E", border: "2px solid #FF6A1A", boxShadow: "0 0 10px rgba(255,106,26,0.65)" }}
                  />
                  <div className="card flex-1 px-5 py-4">
                    <p className="font-mono text-sm" style={{ color: "#FF8A4A" }}>{m.when}</p>
                    <p className="mt-1 font-display font-bold text-lg">{m.what}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="card p-8 md:p-10">
              <h2 className="font-display text-3xl font-black">Supported by leading startup programs</h2>
              <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "#A3A09A" }}>
                Penny Perks is part of startup programs run by global technology companies and the
                Government of Tamil Nadu — StartupTN (STN99649), and programs from MongoDB, Auth0,
                Notion and Zoho for MSME. Program logos are shown only in line with each program&apos;s
                brand rules.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {SUPPORTED_BY.map((p) => (
                  <span key={p} className="badge" style={{ fontSize: "0.8rem", padding: "0.45rem 0.9rem" }}>{p}</span>
                ))}
              </div>
              <Link to="/team" className="mt-7 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                Meet the team <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
