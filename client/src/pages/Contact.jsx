import { Mail } from "lucide-react";
import DemoForm from "../components/DemoForm";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";
import { COMPANY } from "../lib/content";

export default function Contact() {
  return (
    <>
      <Seo title="Contact / Book a demo" description="Book a free 20-minute Penny Perks POS demo at your outlet or online. Email hello@pennyperks.in." />
      <PageHero
        serifLead="running a restaurant or a campus? let's talk —"
        title="Contact / Book a demo"
        lead="See Penny Perks POS in your restaurant. Book a 20-minute demo, free, at your outlet or online."
      />
      <section className="px-5 pb-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5">
            <Reveal>
              <div className="card p-6">
                <p className="eyebrow">Email us</p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li>General — <a className="font-semibold hover:text-[#FF8A4A]" href={`mailto:${COMPANY.emails.general}`}>{COMPANY.emails.general}</a></li>
                  <li>Sales &amp; demos — <a className="font-semibold hover:text-[#FF8A4A]" href={`mailto:${COMPANY.emails.sales}`}>{COMPANY.emails.sales}</a></li>
                  <li>Careers — <a className="font-semibold hover:text-[#FF8A4A]" href={`mailto:${COMPANY.emails.careers}`}>{COMPANY.emails.careers}</a></li>
                  <li>Support — <a className="font-semibold hover:text-[#FF8A4A]" href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a></li>
                </ul>
                <p className="mt-4 flex items-center gap-2 text-sm" style={{ color: "#A3A09A" }}>
                  <Mail size={15} aria-hidden /> We usually reply within one business day.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="card p-6">
                <p className="eyebrow">Elsewhere</p>
                <ul className="mt-4 space-y-2 text-sm" style={{ color: "#C9C6BF" }}>
                  <li>Based in {COMPANY.location}.</li>
                  <li>WhatsApp business number — to be announced here once confirmed.</li>
                  <li>Client login — <a href="/client/login" className="font-semibold hover:text-[#FF8A4A]">sign in to your dashboard</a></li>
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <SectionHeading eyebrow="Demo request" title="Book your free demo" />
            <DemoForm variant="demo" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
