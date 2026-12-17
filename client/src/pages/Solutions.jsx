import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DemoForm from "../components/DemoForm";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";
import { PosCinematicScene } from "../components/PosCinematicStory";

const PAINS = [
  { pain: "Long queues at the counter", fix: "Waiters take orders from their phones and bills close in seconds — even fully offline." },
  { pain: "Lost or re-written KOTs", fix: "Kitchen order tickets print automatically from the order, every time." },
  { pain: "Juggling Swiggy, Zomato and your own billing", fix: "Delivery orders arrive in one screen, next to counter billing and GST-ready reports." },
];

export function RestaurantsPage() {
  return (
    <>
      <Seo title="Solutions for restaurants" description="From the counter to the kitchen to delivery apps, Penny Perks POS keeps every order in one place, even when the internet doesn't cooperate." />
      <PageHero
        serifLead="from the counter to the kitchen —"
        title="Restaurants & cafés"
        lead="From the counter to the kitchen to delivery apps, Penny Perks POS keeps every order in one place, even when the internet doesn't cooperate."
      />
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="The problems we hear every week" title="Sound familiar?" />
          <div className="grid gap-5 md:grid-cols-3">
            {PAINS.map((p) => (
              <Reveal key={p.pain}>
                <div className="card p-6 h-full">
                  <h3 className="font-display text-xl font-bold">{p.pain}</h3>
                  <p className="mt-3 leading-relaxed" style={{ color: "#94A3B8" }}><span style={{ color: "#60A5FA" }}>Penny Perks POS: </span>{p.fix}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Reveal><div className="h-[430px] sm:h-[500px] lg:h-[540px]"><PosCinematicScene finalState /></div></Reveal>
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-black">Offline is not a feature. It&apos;s the point.</h2>
            <p className="mt-4 text-lg leading-relaxed" style={{ color: "#94A3B8" }}>
              Billing runs on your outlet&apos;s own PC and syncs to the cloud when it can. Wi-Fi drops,
              internet drops — the queue keeps moving, KOTs keep printing, and GST-ready reports are
              still there at the end of the day.
            </p>
            <p className="mt-4 font-mono" style={{ color: "#60A5FA" }}>Live in 5 outlets across Tamil Nadu.</p>
            <Link to="/contact" className="btn-primary mt-7">Book a free demo <ArrowRight size={16} aria-hidden /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function EducationPage() {
  return (
    <>
      <Seo title="Solutions for education" description="Software campuses actually use, starting with library management — and proof schools already use Penny Perks-built software (psgvg.in)." />
      <PageHero
        serifLead="software campuses actually use —"
        title="Schools, colleges & universities"
        lead="Software that campuses actually use, starting with library management and expanding across campus operations."
      />
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl grid gap-5 md:grid-cols-3">
          {[
            { title: "Library management", text: "Penny Perks LMS (Coming 2027): cataloguing, issue and return with fines, student and staff logins, smart search and librarian reports." },
            { title: "Student & staff access", text: "Separate logins for administrators, institutions, teachers and students — the same role-based approach already proven in psgvg.in." },
            { title: "Campus software, growing", text: "We build with schools and colleges, at their counters and in their classrooms. LMS is the first campus product; more follows." },
          ].map((c) => (
            <Reveal key={c.title}>
              <div className="card p-6 h-full">
                <h3 className="font-display text-xl font-bold">{c.title}</h3>
                <p className="mt-3 leading-relaxed" style={{ color: "#94A3B8" }}>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="card p-8 md:p-10">
              <span className="badge badge-brand">Already in schools</span>
              <h2 className="font-display text-3xl font-black mt-4">psgvg.in — dyslexia screening in about 5 minutes</h2>
              <p className="mt-4 max-w-3xl leading-relaxed" style={{ color: "#94A3B8" }}>
                Built for PSG &amp; Sons&apos; Charities, psgvg.in lets schools in Coimbatore screen a child in
                about 5 minutes, in English or Tamil — with separate logins for administrators, schools,
                teachers and students, online subscription payments, and emailed PDF reports.
              </p>
              <Link to="/customers" className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: "#60A5FA" }}>
                Read the case study <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading serifLead="be first in line —" title="Join LMS early access" />
          <DemoForm variant="lms" />
        </div>
      </section>
    </>
  );
}

export default RestaurantsPage;
