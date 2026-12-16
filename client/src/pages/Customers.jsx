import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, Reveal, Seo } from "../components/ui";

function CaseStudy({ badge, title, number, challenge, solution, result, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="card card-static p-7 md:p-10 h-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="badge badge-brand">{badge}</span>
          <span className="case-number font-mono text-2xl font-bold" style={{ color: "#C5A46D" }}>{number}</span>
        </div>
        <h2 className="font-display text-3xl font-black mt-4">{title}</h2>
        <dl className="mt-6 space-y-4">
          <div>
            <dt className="eyebrow" style={{ fontSize: "0.65rem" }}>Challenge</dt>
            <dd className="mt-1 leading-relaxed" style={{ color: "#A6A29A" }}>{challenge}</dd>
          </div>
          <div>
            <dt className="eyebrow" style={{ fontSize: "0.65rem" }}>Solution</dt>
            <dd className="mt-1 leading-relaxed" style={{ color: "#A6A29A" }}>{solution}</dd>
          </div>
          <div>
            <dt className="eyebrow" style={{ fontSize: "0.65rem" }}>Result</dt>
            <dd className="mt-1 leading-relaxed" style={{ color: "#F6F3EC" }}>{result}</dd>
          </div>
        </dl>
      </article>
    </Reveal>
  );
}

const GALLERY = [
  { kicker: "Screening", title: "~5 minutes", text: "A child screened in about five minutes, in English or Tamil." },
  { kicker: "Roles", title: "Four logins", text: "Administrators, schools, teachers and students — each seeing only their own view." },
  { kicker: "Payments", title: "Subscriptions", text: "Online subscription payments built into the platform." },
  { kicker: "Reports", title: "Emailed PDFs", text: "Screening reports delivered as emailed PDFs." },
];

/** Full-width case-study opening with a drag gallery of feature panels. */
function CaseOpening() {
  const trackRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0 });
  const onPointerDown = (e) => {
    const el = trackRef.current;
    if (!el || e.pointerType === "touch") return;
    e.preventDefault();
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft };
    try { el.setPointerCapture?.(e.pointerId); } catch { /* noop */ }
  };
  const onPointerMove = (e) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };
  const endDrag = (e) => {
    drag.current.down = false;
    try { trackRef.current?.releasePointerCapture?.(e.pointerId); } catch { /* noop */ }
  };
  const onTrackKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    trackRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };
  return (
    <section className="px-5 pb-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[28px] p-8 md:p-14"
            style={{
              background: "radial-gradient(60rem 26rem at 85% -10%, rgba(197, 164, 109,0.28), transparent 60%), linear-gradient(135deg,#1B1B1B,#080808 55%)",
              border: "1px solid #303030",
            }}
          >
            <p className="eyebrow">psgvg.in · For PSG &amp; Sons&apos; Charities</p>
            <h2 className="font-display font-black tracking-tight leading-[0.98] mt-4" style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}>
              Screening a child<br />in <span style={{ color: "#C5A46D" }}>five minutes.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "#A6A29A" }}>
              A dyslexia screening platform for schools in Coimbatore — in English or Tamil,
              with separate user roles, subscription payments and emailed PDF reports.
            </p>
            <div
              ref={trackRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={onTrackKeyDown}
              className="mt-10 flex gap-5 overflow-x-auto pb-3 work-track"
              role="region"
              aria-label="psgvg.in feature gallery — drag to explore"
              tabIndex={0}
            >
              {GALLERY.map((g, i) => (
                <article
                  key={g.title}
                  className="card card-static shrink-0 p-6"
                  style={{ width: "min(72vw, 320px)", scrollSnapAlign: "start" }}
                 
                >
                  <p className="eyebrow" style={{ fontSize: "0.65rem" }}>{g.kicker}</p>
                  <p className="font-display text-3xl font-black mt-3" style={{ color: i === 0 ? "#C5A46D" : "#F6F3EC" }}>{g.title}</p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "#A6A29A" }}>{g.text}</p>
                  <p className="font-mono text-xs mt-5" style={{ color: "#77726A" }}>0{i + 1} / 0{GALLERY.length}</p>
                </article>
              ))}
            </div>
            <p className="mt-2 text-xs font-mono tracking-widest" style={{ color: "#A6A29A" }}>DRAG TO EXPLORE →</p>
          </div>
        </Reveal>
      </div>
    </section>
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
      <CaseOpening />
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
            delay={0.15}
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
              <p className="mt-4 max-w-3xl leading-relaxed" style={{ color: "#A6A29A" }}>
                Five restaurant outlets run their billing on Penny Perks POS today — offline-first billing,
                waiter phone ordering, automatic kitchen tickets and GST-ready reports.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-3" aria-label="Customer logos appear here with permission">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="flex h-24 items-center justify-center rounded-2xl text-center text-sm px-4"
                    style={{ border: "1px dashed #4F493F", color: "#A6A29A" }}
                  >
                    Outlet logo shown here with permission
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs" style={{ color: "#A6A29A" }}>
                Logos and owner quotes are published only with written permission.
              </p>
              <Link to="/products/pos" className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#D6B77D" }}>
                Explore Penny Perks POS <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
