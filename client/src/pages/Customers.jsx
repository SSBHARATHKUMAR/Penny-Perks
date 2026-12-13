import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, Reveal, Seo } from "../components/ui";

function CaseStudy({ badge, title, number, challenge, solution, result }) {
  return (
    <Reveal>
      <article className="card p-7 md:p-10 h-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="badge badge-brand">{badge}</span>
          <span className="font-mono text-2xl font-bold" style={{ color: "#FF6A1A" }}>{number}</span>
        </div>
        <h2 className="font-display text-3xl font-black mt-4">{title}</h2>
        <dl className="mt-6 space-y-4">
          <div>
            <dt className="eyebrow" style={{ fontSize: "0.65rem" }}>Challenge</dt>
            <dd className="mt-1 leading-relaxed" style={{ color: "#A3A09A" }}>{challenge}</dd>
          </div>
          <div>
            <dt className="eyebrow" style={{ fontSize: "0.65rem" }}>Solution</dt>
            <dd className="mt-1 leading-relaxed" style={{ color: "#A3A09A" }}>{solution}</dd>
          </div>
          <div>
            <dt className="eyebrow" style={{ fontSize: "0.65rem" }}>Result</dt>
            <dd className="mt-1 leading-relaxed" style={{ color: "#C9C6BF" }}>{result}</dd>
          </div>
        </dl>
      </article>
    </Reveal>
  );
}

export default function Customers() {
  return (
    <>
      <Seo title="Customers and work" description="psgvg.in dyslexia screening, DRAT & DRT Chennai display boards, and Penny Perks POS live in 5 restaurant outlets." />
      <PageHero
        serifLead="real work, real users —"
        title="Customers & work"
        lead="Products built with the businesses and institutions that use them every day."
      />
      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <CaseStudy
            badge="psgvg.in · Coimbatore · Education"
            title="Dyslexia screening for PSG & Sons' Charities"
            number="~5 min"
            challenge="Schools needed an accessible way to screen children for dyslexia, in English or Tamil, without specialist tooling in every classroom."
            solution="A role-based web platform with separate logins for administrators, schools, teachers and students, online subscription payments, and emailed PDF reports."
            result="Schools in Coimbatore can now screen a child in about five minutes, in English or Tamil."
          />
          <CaseStudy
            badge="DRAT & DRT · Chennai · Courts"
            title="Digital cause-list display boards"
            number="Daily hearings"
            challenge="Advocates and litigants waiting in the tribunal had no clear, shared view of the day's cause list or which matter was being heard."
            solution="Digital cause-list display boards for the Debts Recovery Appellate Tribunal (DRAT) and Debts Recovery Tribunal (DRT), Chennai, built and installed by Penny Perks."
            result="The screens show the day's cause list and case status, so everyone in the waiting area can follow proceedings without crowding the courtroom."
          />
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="card p-8 md:p-10">
              <span className="badge badge-brand">Live in 5 outlets · Tamil Nadu</span>
              <h2 className="font-display text-3xl font-black mt-4">Penny Perks POS customers</h2>
              <p className="mt-4 max-w-3xl leading-relaxed" style={{ color: "#A3A09A" }}>
                Five restaurant outlets run their billing on Penny Perks POS today — offline-first billing,
                waiter phone ordering, automatic kitchen tickets and GST-ready reports.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-3" aria-label="Customer logos appear here with permission">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="flex h-24 items-center justify-center rounded-2xl text-center text-sm px-4"
                    style={{ border: "1px dashed #3a3a3a", color: "#A3A09A" }}
                  >
                    Outlet logo shown here with permission
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs" style={{ color: "#A3A09A" }}>
                Logos and owner quotes are published only with written permission.
              </p>
              <Link to="/products/pos" className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#FF8A4A" }}>
                Explore Penny Perks POS <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
