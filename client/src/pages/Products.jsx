import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import DemoForm from "../components/DemoForm";
import { PageHero, PosMockup, Reveal, SectionHeading, Seo } from "../components/ui";
import { FUTURE_PRODUCTS, LMS, POS } from "../lib/content";

export function ProductsIndex() {
  return (
    <>
      <Seo title="Products — POS & LMS" description="Penny Perks POS is live in 5 outlets. Penny Perks LMS for schools and colleges arrives in 2027." />
      <PageHero
        serifLead="simple software, honestly priced —"
        title="Products"
        lead="One product live in real outlets today. One in schools and colleges next. Start with the one your counter or campus needs."
      />
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Link to="/products/pos" className="card block p-8 h-full">
              <span className="badge badge-brand">{POS.badge}</span>
              <h2 className="font-display text-3xl font-black mt-4">{POS.name}</h2>
              <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{POS.tagline}</p>
              <p className="mt-4 font-mono text-sm" style={{ color: "#FF8A4A" }}>{POS.keywords}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                See it in action <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </Reveal>
          <Reveal>
            <Link to="/products/lms" className="card block p-8 h-full">
              <span className="badge">{LMS.badge}</span>
              <h2 className="font-display text-3xl font-black mt-4">{LMS.name}</h2>
              <p className="mt-2 text-lg" style={{ color: "#A3A09A" }}>{LMS.tagline}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                Join early access <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mx-auto max-w-7xl mt-16">
          <SectionHeading eyebrow="What's next at Penny Perks" title="We're building more." />
          <p style={{ color: "#A3A09A" }} className="mb-6">Be the first to know.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {FUTURE_PRODUCTS.map((name) => (
              <div key={name} className="card p-6 text-center">
                <Lock className="mx-auto" size={18} style={{ color: "#FF6A1A" }} aria-hidden />
                <p className="mt-3 font-display font-bold">{name}</p>
                <p className="badge mt-2">Coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PosPage() {
  return (
    <>
      <Seo title="Penny Perks POS — Fast, offline-first billing" description="Offline billing on your outlet PC, waiter phone ordering, automatic KOTs, Swiggy & Zomato in one screen, GST-ready reports. ₹12,000/outlet/year." />
      <PageHero
        eyebrow={POS.badge}
        serifLead="fast, offline-first billing for restaurants —"
        title="Penny Perks POS"
        lead={POS.tagline}
      />
      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2">
          <Reveal><PosMockup /></Reveal>
          <Reveal>
            <div className="card p-8">
              <p className="eyebrow">Pricing</p>
              <p className="font-display text-4xl font-black mt-3">₹12,000 <span className="text-base font-semibold" style={{ color: "#A3A09A" }}>per outlet / year</span></p>
              <p className="mt-2 font-mono" style={{ color: "#FF8A4A" }}>One-time setup fee: ₹5,000</p>
              <p className="mt-4 leading-relaxed" style={{ color: "#A3A09A" }}>
                Includes updates and support. One clear yearly price, with no per-transaction fees.
              </p>
              <p className="mt-4 text-sm rounded-xl px-4 py-3" style={{ border: "1px solid #333", color: "#C9C6BF" }}>{POS.comingSoon}</p>
              <Link to="/contact" className="btn-primary mt-6">Book a free demo <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Everything the counter needs" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POS.features.map((f) => (
              <Reveal key={f.title}>
                <div className="card p-6 h-full">
                  <h3 className="font-display text-xl font-bold">{f.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="How it works" />
          <div className="grid gap-5 md:grid-cols-3">
            {POS.steps.map((s, i) => (
              <Reveal key={s.title}>
                <div className="card p-6 h-full">
                  <span className="font-mono text-2xl" style={{ color: "#FF6A1A" }}>0{i + 1}</span>
                  <h3 className="font-display text-xl font-bold mt-3">{s.title}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Questions, answered" />
          <div className="space-y-4">
            {POS.faqs.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="font-display font-bold cursor-pointer">{f.q}</summary>
                <p className="mt-3 leading-relaxed" style={{ color: "#A3A09A" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading serifLead="see it at your counter —" title="Book a demo" />
          <DemoForm variant="demo" fixedProjectType="Penny Perks POS" />
        </div>
      </section>
    </>
  );
}

export function LmsPage() {
  return (
    <>
      <Seo title="Penny Perks LMS — Coming 2027" description="A modern library system for schools and colleges: cataloguing, issue/return, fines, smart search and librarian reports. Join early access." />
      <PageHero
        eyebrow="Coming 2027"
        serifLead="a modern library system —"
        title="Penny Perks LMS"
        lead={LMS.tagline}
      />
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="card p-8 h-full">
              <h2 className="font-display text-2xl font-black">What it will do</h2>
              <ul className="mt-5 space-y-3" style={{ color: "#C9C6BF" }}>
                {LMS.features.map((f) => (
                  <li key={f} className="flex gap-3"><span style={{ color: "#FF6A1A" }}>—</span>{f}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm rounded-xl px-4 py-3" style={{ border: "1px solid #333", color: "#C9C6BF" }}>
                {LMS.inDevelopment}
              </p>
              <p className="mt-4" style={{ color: "#A3A09A" }}>{LMS.audience}</p>
              <p className="mt-2 text-sm" style={{ color: "#A3A09A" }}>
                Pricing: per-institution yearly price, to be announced before launch.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-2xl font-black mb-5">Join the early access list</h2>
            <DemoForm variant="lms" />
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default ProductsIndex;
