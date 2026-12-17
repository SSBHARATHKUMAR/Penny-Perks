import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "../motion/primitives";
import { ArrowRight } from "lucide-react";
import { PageHero, PhotoFigure, Reveal, SectionHeading, Seo } from "../components/ui";
import { MaskedLines, OverlapComposition, ScrollWord } from "../components/Kinetic";
import { photoSrcSet, photoWebp } from "../components/AuroraStory";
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
        lead="A small team in Tamil Nadu building software that earns its place in the day-to-day."
      />

      <section className="relative overflow-hidden px-5 pb-16">
        <ScrollWord tone="dark" className="absolute -right-8 top-2 text-[clamp(7rem,17vw,14rem)]">CREATE</ScrollWord>
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading title="Our story" />
          <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal dir="left">
            <div className="space-y-5 text-lg leading-relaxed" style={{ color: "#C3D2E8" }}>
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
          <Reveal dir="right" delay={0.12}>
            <PhotoFigure
              direction="right"
              parallax={1}
              pattern="zoom"
              src="/images/photos/about-collaboration-800.jpg"
              webpSrc={photoWebp("/images/photos/about-collaboration-800")}
              srcSet={photoSrcSet("/images/photos/about-collaboration")}
              sizes="(max-width: 1024px) 100vw, 620px"
              alt="Hands around printed charts and a tablet during a planning discussion — illustrative photograph."
              caption="Illustrative photograph — sitting with the people who use the software, on paper and on screen."
              imgClassName="aspect-[16/10]"
            />
          </Reveal>
          </div>
        </div>
      </section>

      {/* THE PEOPLE — slow cinematic portrait beside the working story */}
      <section className="relative overflow-hidden px-5 pb-16" aria-label="The people behind Penny Perks">
        <div className="relative mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-12">
          <Reveal dir="left" className="lg:col-span-5">
            <OverlapComposition word="TEAM" tone="dark">
              <h2
                aria-label="Small team, real work, long memory."
                className="font-display font-black tracking-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.02 }}
              >
                <MaskedLines lines={["Small team,", "real work,", "long memory."]} stagger={0.12} />
              </h2>
            </OverlapComposition>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: "#C3D2E8" }}>
              Nine engineers, one habit: sit with the people who use the software —
              at a restaurant counter, in a school office, beside a tribunal display —
              and build exactly what that room needs.
            </p>
            <p className="mt-4 leading-relaxed" style={{ color: "#94A3B8" }}>
              It keeps the product honest. Every feature has to survive a busy Friday
              service or a Monday-morning library rush before it ships.
            </p>
          </Reveal>
          <Reveal dir="right" delay={0.12} className="lg:col-span-7 lg:mt-10">
            <PhotoFigure
              src="/images/photos/team-workspace-800.jpg"
              webpSrc={photoWebp("/images/photos/team-workspace-800")}
              srcSet={photoSrcSet("/images/photos/team-workspace")}
              sizes="(max-width: 1024px) 100vw, 700px"
              alt="Colleagues working on laptops together around a wooden table — illustrative photograph."
              caption="Illustrative photograph — the way work actually happens here: around one table, on real problems."
              direction="up"
              pattern="zoom"
              parallax={1}
              objectPosition="50% 32%"
              imgClassName="aspect-[4/3] lg:aspect-[16/11]"
            />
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
                  <span className="font-mono" style={{ color: "#3B82F6" }}>0{i + 1}</span>
                  <h3 className="font-display text-xl font-bold mt-3">{v.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#94A3B8" }}>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Drag to travel the journey" title="Milestones" />
          <div
            ref={timelineRef}
            className="relative overflow-x-auto pb-4"
            role="list"
            aria-label="Company milestones timeline"
            tabIndex={0}
           
          >
            {/* Connecting line draws itself left → right as the journey enters */}
            <motion.div
              aria-hidden="true"
              className="absolute left-0 top-[27px] h-[2px] rounded-full"
              style={{ width: "max(100%, 1400px)", background: "linear-gradient(90deg,#3B82F6,#60A5FA)", transformOrigin: "left", boxShadow: "0 0 12px rgba(59, 130, 246,0.4)" }}
              initial={{ scaleX: reduced ? 1 : 0 }}
              animate={{ scaleX: timelineInView || reduced ? 1 : 0 }}
              transition={{ duration: reduced ? 0.01 : 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="flex w-max gap-8 px-1 pt-2">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.what}
                  role="listitem"
                  className="relative w-[260px] shrink-0"
                  initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  animate={timelineInView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.55, delay: reduced ? 0 : i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    aria-hidden="true"
                    className="relative z-10 block h-4 w-4 rounded-full"
                    style={{ background: "#080B12", border: "2px solid #3B82F6", boxShadow: "0 0 10px rgba(59, 130, 246,0.65)" }}
                  />
                  <p className="font-display font-black mt-5 leading-none" style={{ color: "#293449", fontSize: "2.6rem" }} aria-hidden="true">
                    {m.when.match(/\d{4}/)?.[0] || "—"}
                  </p>
                  <p className="font-mono text-sm mt-2" style={{ color: "#60A5FA" }}>{m.when}</p>
                  <p className="mt-2 font-display font-bold text-lg leading-snug">{m.what}</p>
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
              <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "#94A3B8" }}>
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
              <Link to="/team" className="mt-7 inline-flex items-center gap-2 font-semibold" style={{ color: "#60A5FA" }}>
                Meet the team <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
