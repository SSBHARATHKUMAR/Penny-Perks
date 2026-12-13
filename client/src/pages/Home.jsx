import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import { PosMockup, Reveal, SectionHeading, Seo, StatCounter } from "../components/ui";
import { FUTURE_PRODUCTS, LMS, POS, WHY } from "../lib/content";

export default function Home() {
  return (
    <>
      <Seo
        title="Penny Perks — Run your business. Not your billing."
        description="Penny Perks builds simple, affordable software that works offline and is set up in a day, starting with a restaurant POS already live in outlets across Tamil Nadu."
      />

      {/* HERO */}
      <section className="spotlight px-5 pt-36 pb-16 md:pt-44 md:pb-24">
        <div className="mx-auto max-w-7xl grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="badge badge-brand">StartupTN-registered startup</span>
              <p className="font-serif italic text-2xl md:text-3xl mt-6" style={{ color: "#FF8A4A" }}>
                not just a billing app —
              </p>
              <h1 className="font-display font-black leading-[0.95] tracking-tight text-5xl md:text-7xl xl:text-8xl">
                Run your business. <span style={{ color: "#FF6A1A" }}>Not your billing.</span>
              </h1>
              <p className="eyebrow mt-6">Software for Indian restaurants and campuses</p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed" style={{ color: "#A3A09A" }}>
                Penny Perks builds simple, affordable software that works offline and is set up in a day,
                starting with a restaurant POS already live in outlets across Tamil Nadu.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  Book a free demo <ArrowRight size={16} aria-hidden />
                </Link>
                <Link to="/products" className="btn-ghost">Explore products</Link>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <PosMockup />
          </Reveal>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="px-5 py-8" style={{ borderTop: "1px solid #262626", borderBottom: "1px solid #262626" }}>
        <p className="text-center text-sm md:text-base" style={{ color: "#A3A09A" }}>
          Registered with StartupTN · Udyam-registered MSME · Supported by startup programs from{" "}
          <span className="font-semibold" style={{ color: "#F5F3EE" }}>MongoDB, Auth0, Notion and Zoho</span>
        </p>
      </section>

      {/* STATEMENT */}
      <section className="px-5 py-24 md:py-32">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="font-display font-black tracking-tight text-4xl leading-tight md:text-6xl">
            Built for the counter, <span style={{ color: "#FF6A1A" }}>the kitchen</span> and the classroom.
          </p>
        </Reveal>
      </section>

      {/* STATS */}
      <section className="px-5 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal><StatCounter value={5} label="restaurant outlets running Penny Perks POS" /></Reveal>
          <Reveal>
            <StatCounter value={1} label="day typical setup time" footnote="Typical setup time — confirm scheduling for your outlet." />
          </Reveal>
          <Reveal><StatCounter value={100} suffix="%" label="offline-capable billing" /></Reveal>
          <Reveal><StatCounter value={9} label="engineers on the team" /></Reveal>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="what we build —" title="Products" />
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <Link to="/products/pos" className="card block p-8 h-full">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm" style={{ color: "#FF6A1A" }}>01</span>
                  <span className="badge badge-brand">{POS.badge}</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-black mt-5">{POS.name}</h3>
                <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{POS.tagline}</p>
                <p className="mt-4 text-sm font-mono" style={{ color: "#FF8A4A" }}>{POS.keywords}</p>
                <div className="mt-6"><PosMockup compact /></div>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                  See it in action <ArrowRight size={16} aria-hidden />
                </span>
              </Link>
            </Reveal>
            <Reveal>
              <Link to="/products/lms" className="card block p-8 h-full">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm" style={{ color: "#FF6A1A" }}>02</span>
                  <span className="badge">{LMS.badge}</span>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-black mt-5">{LMS.name}</h3>
                <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{LMS.tagline}</p>
                <ul className="mt-6 space-y-2" style={{ color: "#C9C6BF" }}>
                  {LMS.features.slice(0, 4).map((f) => (
                    <li key={f}>— {f}</li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                  Join the early access list <ArrowRight size={16} aria-hidden />
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal className="mt-6">
            <div className="card p-6 md:p-8">
              <p className="eyebrow">What&apos;s next at Penny Perks</p>
              <p className="mt-2" style={{ color: "#A3A09A" }}>We&apos;re building more. Be the first to know.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {FUTURE_PRODUCTS.map((name) => (
                  <div key={name} className="rounded-2xl p-5 text-center" style={{ border: "1px solid #262626", background: "#101010" }}>
                    <Lock className="mx-auto" size={18} style={{ color: "#FF6A1A" }} aria-hidden />
                    <p className="mt-3 font-display font-bold">{name}</p>
                    <p className="badge mt-2">Coming soon</p>
                  </div>
                ))}
              </div>
              <Link to="/services" className="mt-6 inline-block font-semibold hover:text-[#FF8A4A]" style={{ color: "#C9C6BF" }}>
                Need custom software? See our services →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Why Penny Perks" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <Reveal key={w.title}>
                <div className="card p-6 h-full">
                  <span className="font-mono" style={{ color: "#FF6A1A" }}>0{i + 1}</span>
                  <h3 className="font-display text-xl font-bold mt-3">{w.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="our work —" title="Made for real counters and classrooms" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { tag: "Coimbatore · Education", title: "psgvg.in", number: "~5 min", text: "Dyslexia screening in English and Tamil, with separate logins and emailed PDF reports." },
              { tag: "Chennai · Courts", title: "DRAT & DRT Chennai", number: "Daily cause lists", text: "Digital cause-list display boards showing the day's hearings and case status." },
              { tag: "Tamil Nadu · Restaurants", title: "Penny Perks POS outlets", number: "Live in 5 outlets", text: "Offline-first billing, waiter phone ordering and automatic KOT printing." },
            ].map((c) => (
              <Reveal key={c.title}>
                <Link to="/customers" className="card block p-7 h-full">
                  <span className="badge">{c.tag}</span>
                  <h3 className="font-display text-2xl font-black mt-4">{c.title}</h3>
                  <p className="font-mono text-3xl font-bold mt-4" style={{ color: "#FF6A1A" }}>{c.number}</p>
                  <p className="mt-3 leading-relaxed" style={{ color: "#A3A09A" }}>{c.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm" style={{ color: "#A3A09A" }}>
            Restaurant owner stories and logos are published with written permission —{" "}
            <Link to="/customers" className="font-semibold hover:text-[#FF8A4A]">see our customer work</Link>.
          </p>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Services" eyebrow="Alongside our products" />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { no: "01", title: "Web platforms", text: "Role-based web applications with payments, reports and email." },
              { no: "02", title: "Court display board systems", text: "Cause-list boards for DRAT and DRT, Chennai." },
              { no: "03", title: "Custom business software", text: "Billing, booking and approval workflows built for your team." },
            ].map((s) => (
              <Reveal key={s.no}>
                <Link to="/services" className="card block p-7 h-full">
                  <span className="font-mono" style={{ color: "#FF6A1A" }}>{s.no}</span>
                  <h3 className="font-display text-xl font-bold mt-3">{s.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{s.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="spotlight px-5 pb-8">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="font-serif italic text-2xl" style={{ color: "#FF8A4A" }}>Running a restaurant or a campus?</p>
          <h2 className="font-display font-black tracking-tight text-4xl md:text-6xl mt-3">
            See Penny Perks POS in your restaurant.
          </h2>
          <p className="mt-4 text-lg" style={{ color: "#A3A09A" }}>
            Book a 20-minute demo, free, at your outlet or online.
          </p>
          <Link to="/contact" className="btn-primary mt-8" style={{ fontSize: "1.05rem", padding: "1rem 2rem" }}>
            Book a free demo <ArrowRight size={18} aria-hidden />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
