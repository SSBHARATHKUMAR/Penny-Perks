import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "../motion/primitives";
import { ArrowRight } from "lucide-react";
import { PageHero, PhotoFigure, Reveal, SectionHeading, Seo } from "../components/ui";
import { ScrollWord } from "../components/Kinetic";
import { MILESTONES, SUPPORTED_BY, VALUES } from "../lib/content";

export default function About() {
  const reduced = usePrefersReducedMotion();
  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.25 });
  const drag = useRef({ down: false, startX: 0, startScroll: 0 });

  const onTimelinePointerDown = (e) => {
    const el = timelineRef.current;
    if (!el || e.pointerType === "touch") return;
    e.preventDefault();
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft };
    try { el.setPointerCapture?.(e.pointerId); } catch { /* noop */ }
  };
  const onTimelinePointerMove = (e) => {
    const el = timelineRef.current;
    if (!el || !drag.current.down) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };
  const endTimelineDrag = (e) => {
    drag.current.down = false;
    try { timelineRef.current?.releasePointerCapture?.(e.pointerId); } catch { /* noop */ }
  };
  const onTimelineKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    timelineRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  return (
    <>
      <Seo title="About" description="Penny Perks builds simple, affordable software for the small restaurants, schools and institutions that big software forgot." />
      <PageHero
        serifLead="built in Tamil Nadu, for India —"
        title="About Penny Perks"
        lead="Our story, mission, vision and the values behind every product we ship."
      />

      {/* Warm-white storytelling chapter */}
      <section className="light-page relative overflow-hidden px-5 py-16 md:py-20">
        <ScrollWord tone="dark" className="absolute -right-8 top-2 text-[clamp(7rem,17vw,14rem)]">CREATE</ScrollWord>
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading tone="light" serifLead="how it started —" title="Our story" />
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal dir="left">
              <div className="space-y-5 text-lg leading-relaxed" style={{ color: "#33302A" }}>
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
              <div className="mt-7 flex flex-wrap gap-2">
                {["Tamil Nadu", "5 live POS outlets", "Schools & courts", "LMS coming 2027"].map((t) => (
                  <span key={t} className="badge" style={{ borderColor: "#C5A46D", color: "#5E4A24", background: "rgba(197,164,109,0.12)" }}>{t}</span>
                ))}
              </div>
            </Reveal>
            <Reveal dir="right" delay={0.12}>
              <PhotoFigure
                direction="right"
                parallax={1}
                pattern="zoom"
                src="/images/photos/about-collaboration.webp"
                webpSrc="/images/photos/about-collaboration.webp"
                srcSet="/images/photos/about-collaboration-800.webp 800w, /images/photos/about-collaboration.webp 1600w"
                sizes="(max-width: 1024px) 100vw, 560px"
                alt="Real photograph of a diverse product team collaborating around a table with laptops in a bright office."
                caption="Real photography — a small team in Tamil Nadu, building closely with the people who use our software."
                badge="REAL TEAM PHOTO"
                imgClassName="aspect-[16/10]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Obsidian chapter — mission, vision and illustrative systems artwork */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="why we build —" title="Mission & vision" />
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="card p-7 md:p-8 h-full">
                <p className="eyebrow">Mission</p>
                <p className="font-display text-2xl md:text-[1.75rem] font-bold leading-snug mt-4">
                  To give every small business and institution in India software that is simple,
                  affordable and built for how they actually work.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card p-7 md:p-8 h-full">
                <p className="eyebrow">Vision</p>
                <p className="font-display text-2xl md:text-[1.75rem] font-bold leading-snug mt-4">
                  To become India&apos;s most trusted AI-native software company for the businesses
                  and campuses that big software forgot.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal className="mt-6">
            <PhotoFigure
              direction="up"
              parallax={2}
              pattern="drift"
              src="/images/network-isometric.jpg"
              alt="Glass blocks connected by streams of light on dark platforms — illustrative artwork of connected systems."
              caption="Illustrative artwork — connected systems that keep people, counters and classrooms in sync."
              badge="ILLUSTRATIVE ARTWORK"
              imgClassName="aspect-[16/10] md:aspect-[21/9]"
            />
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="what guides us —" title="Core values" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title}>
                <div className="card p-6 h-full">
                  <span className="font-mono" style={{ color: "#C5A46D" }}>0{i + 1}</span>
                  <h3 className="font-display text-xl font-bold mt-3">{v.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A6A29A" }}>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Drag to travel the journey" serifLead="the road so far —" title="Milestones" />
          <div
            ref={timelineRef}
            onPointerDown={onTimelinePointerDown}
            onPointerMove={onTimelinePointerMove}
            onPointerUp={endTimelineDrag}
            onPointerCancel={endTimelineDrag}
            onKeyDown={onTimelineKeyDown}
            className="relative cursor-grab overflow-x-auto pb-4 active:cursor-grabbing"
            role="list"
            aria-label="Company milestones timeline — drag or use arrow keys to explore"
            tabIndex={0}
          >
            {/* Connecting line draws itself left → right as the journey enters */}
            <motion.div
              aria-hidden="true"
              className="absolute left-0 top-[27px] h-[2px] rounded-full"
              style={{ width: "100%", background: "linear-gradient(90deg,#A8864E,#E0C994)", transformOrigin: "left" }}
              initial={{ scaleX: reduced ? 1 : 0 }}
              animate={{ scaleX: timelineInView || reduced ? 1 : 0 }}
              transition={{ duration: reduced ? 0.01 : 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="flex w-max gap-4 px-1 pt-2 md:gap-5">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.what}
                  role="listitem"
                  className="relative w-[224px] shrink-0 md:w-[228px]"
                  initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  animate={timelineInView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{ duration: 0.55, delay: reduced ? 0 : i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    aria-hidden="true"
                    className="relative z-10 block h-4 w-4 rounded-full"
                    style={{ background: "#080808", border: "2px solid #C5A46D" }}
                  />
                  <p className="font-display font-black mt-5 leading-none" style={{ color: "#303030", fontSize: "2.6rem" }} aria-hidden="true">
                    {m.when.match(/\d{4}/)?.[0] || "—"}
                  </p>
                  <p className="font-mono text-sm mt-2" style={{ color: "#C5A46D" }}>{m.when}</p>
                  <p className="mt-2 font-display font-bold text-lg leading-snug">{m.what}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="card p-8 md:p-10">
              <p className="eyebrow">Programs &amp; recognition</p>
              <h2 className="font-display text-3xl font-black mt-3">Supported by leading startup programs</h2>
              <p className="mt-3 max-w-3xl leading-relaxed" style={{ color: "#A6A29A" }}>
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
              <Link to="/team" className="btn-text mt-7">
                Meet the team <ArrowRight size={16} aria-hidden className="card-arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
