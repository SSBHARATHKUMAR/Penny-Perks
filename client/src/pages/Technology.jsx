import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PhotoFigure, Reveal, SectionHeading, Seo, PageHero } from "../components/ui";
import { photoSrcSet, photoWebp } from "../components/AuroraStory";
import { MaskedLines, OutlineToSolid, VariableWord } from "../components/Kinetic";
import { Card } from "../components/Card";
import { usePrefersReducedMotion } from "../motion/primitives";

const BLOCKS = [
  {
    title: "Offline-first architecture",
    text: "Penny Perks POS runs on the outlet's own PC. Billing, orders and KOT printing keep working with no internet at all — the way a busy counter actually needs software.",
  },
  {
    title: "Cloud synchronization",
    text: "When internet is available, data syncs securely to the cloud so owners can see their business from anywhere. When it isn't, nothing stops.",
  },
  {
    title: "Authentication & security",
    text: "Logins are protected with industry-standard authentication, passwords are stored hashed, and access is role-based — administrators, clients and staff each see only what belongs to them. Data is encrypted in transit over HTTPS, and your data stays yours: billing data lives on your own PC and syncs securely. We never sell customer data.",
  },
];

export default function Technology() {
  const reduced = usePrefersReducedMotion();
  const diagramRef = useRef(null);
  const diagramInView = useInView(diagramRef, { once: true, amount: 0.4 });
  return (
    <>
      <Seo title="Technology and AI" description="Offline-first software that syncs to the cloud when it can, secured with industry-standard authentication — and our AI roadmap." />
      <PageHero
        serifLead="built to keep working —"
        title="Technology & AI"
        lead="We build offline-first software that syncs to the cloud when it can, secured with industry-standard authentication."
      />

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl grid gap-5 md:grid-cols-3">
          {BLOCKS.map((b, i) => (
            <Card key={b.title} delay={i * 0.09} direction={i % 2 === 0 ? "left" : "right"} staticCard className="p-6">
              <span className="font-mono" style={{ color: "#D58A80" }}>0{i + 1}</span>
              <h2 className="font-display text-xl font-bold mt-3">{b.title}</h2>
              <p className="mt-2 leading-relaxed" style={{ color: "#C4A094" }}>{b.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <Reveal dir="up" delay={0.05}>
            <PhotoFigure
              direction="left"
              parallax={2}
              pattern="zoom"
              src="/images/workflow-devices.jpg"
              alt="Workflow and operations screens across a monitor, laptop, tablets and a phone on a dark desk — illustrative preview."
              caption="Illustrative multi-device setup — the outlet PC, counter screens and phones stay in sync when internet is available, and keep working when it isn't."
              imgClassName="aspect-[16/9] lg:aspect-[21/9]"
            />
          </Reveal>
        </div>
      </section>

      {/* WORKSPACE — engineering photography beside the offline-first principle */}
      <section className="px-5 pb-16" aria-label="Where the software is engineered">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal dir="left">
              <PhotoFigure
                src="/images/photos/technology-workspace-800.jpg"
                webpSrc={photoWebp("/images/photos/technology-workspace-800")}
                srcSet={photoSrcSet("/images/photos/technology-workspace")}
                sizes="(max-width: 1024px) 100vw, 760px"
                alt="A laptop showing code in a dark editor on a desk — illustrative photograph of a software engineering workspace."
                caption="Illustrative photograph — engineered, tested and shipped by our own team in Tamil Nadu."
                direction="left"
                pattern="zoom"
                parallax={1}
                imgClassName="aspect-[16/10]"
              />
            </Reveal>
          </div>
          <Reveal dir="right" delay={0.1} className="lg:col-span-5 lg:mt-16">
            <div className="card p-8">
              <p className="eyebrow">The principle</p>
              <h2
                aria-label="Offline-first, by design."
                className="font-display text-3xl font-black tracking-tight mt-3"
                style={{ lineHeight: 1.05 }}
              >
                <MaskedLines
                  lines={[
                    "Offline-first,",
                    <span key="tech-var-l2"><VariableWord>by design.</VariableWord></span>,
                  ]}
                />
              </h2>
              <p className="mt-4 leading-relaxed" style={{ color: "#C4A094" }}>
                A busy counter cannot wait for the internet. So the outlet PC is the source of
                truth: billing, orders and KOT printing run locally first — and sync securely
                to the cloud only when a connection is there to carry them.
              </p>
              <p className="mt-3 leading-relaxed" style={{ color: "#C4A094" }}>
                When the connection drops, nothing at the counter stops. When it returns,
                everything reconciles — reports stay GST-ready either way.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 pb-16">
        <OutlineToSolid
          tone="dark"
          className="absolute -right-4 top-2 hidden font-display font-black md:block"
          style={{ fontSize: "clamp(5rem, 14vw, 11rem)" }}
        >
          SYNC
        </OutlineToSolid>
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading serifLead="next up —" title="AI roadmap" />
          <p className="mb-6 max-w-3xl leading-relaxed" style={{ color: "#C4A094" }}>
            Next, we&apos;re bringing AI into the tools our customers already use. The items below are{" "}
            <strong style={{ color: "#F7F0E8" }}>in development</strong> — they are not live features today.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Voice ordering — English & Tamil", text: "Take restaurant orders by voice, in English and Tamil, straight into Penny Perks POS." },
              { title: "LMS smart search", text: "Natural-language search across a library collection — for example, “books on thermodynamics for 2nd year”." },
              { title: "AI-native tools for small businesses", text: "Thoughtful AI inside the products businesses already use daily, starting with restaurants and campuses." },
            ].map((r) => (
              <Reveal key={r.title}>
                <div className="card p-6 h-full">
                  <span className="badge badge-brand">In development</span>
                  <h3 className="font-display text-xl font-bold mt-4">{r.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#C4A094" }}>{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto grid max-w-7xl items-stretch gap-6 lg:grid-cols-2">
          <Reveal dir="left" className="h-full">
            <PhotoFigure
              src="/images/code-engineering.jpg"
              webpSrc="/images/code-engineering.webp"
              srcSet="/images/code-engineering-700.jpg 700w, /images/code-engineering.jpg 1200w"
              sizes="(max-width: 1024px) 100vw, 600px"
              alt="Close-up of an engineer's monitor showing application code in a dark editor — illustrative photo."
              caption="Illustrative photo — engineered, tested and shipped by our own team, then supported locally."
              direction="left"
              parallax={1}
              pattern="drift"
              tilt
              imgClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px]"
            />
          </Reveal>
          <Reveal dir="right" delay={0.1}>
            <div className="card p-8 h-full">
              <h2 className="font-display text-2xl font-black">How a typical setup looks</h2>
              <div ref={diagramRef} className="relative mt-6">
                {/* Flow line draws left → right through the architecture */}
                <motion.div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-[15px] hidden h-[2px] rounded-full md:block"
                  style={{ background: "linear-gradient(90deg,#D58A80,#C58B83)", transformOrigin: "left", boxShadow: "0 0 10px rgba(213, 138, 128,0.4)" }}
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  animate={{ scaleX: diagramInView || reduced ? 1 : 0 }}
                  transition={{ duration: reduced ? 0.01 : 1.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <ol className="relative grid gap-6 text-sm grid-cols-2" style={{ color: "#C4A094" }}>
                  {[
                    ["Outlet PC", "POS installed on your own computer; billing works fully offline."],
                    ["Counter & kitchen", "Waiter phones send orders; KOTs print automatically."],
                    ["Secure sync", "When internet is available, records sync to the cloud over HTTPS."],
                    ["Reports", "GST-ready sales reports for the owner, backed up by our support team."],
                  ].map(([t, d], i) => (
                    <li key={t}>
                      <span
                        aria-hidden="true"
                        className="relative z-10 mb-4 flex h-[30px] w-[30px] items-center justify-center rounded-full font-mono text-sm font-bold"
                        style={{ background: "#35152F", border: "2px solid #D58A80", color: "#C58B83" }}
                      >
                        {i + 1}
                      </span>
                      <span className="font-display block text-base font-bold" style={{ color: "#F7F0E8" }}>{t}</span>
                      <span className="mt-1 block leading-relaxed">{d}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-8 flex flex-wrap gap-2" aria-label="Technology stack">
                {["React + Vite", "Node + Express", "MongoDB + Mongoose", "JWT authentication", "Offline-first sync", "HTTPS in transit"].map((t) => (
                  <span key={t} className="badge" style={{ fontSize: "0.78rem", padding: "0.45rem 0.85rem", textTransform: "none", letterSpacing: "0.02em" }}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
