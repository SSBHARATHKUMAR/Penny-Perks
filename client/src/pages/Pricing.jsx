import DemoForm from "../components/DemoForm";
import { PageHero, Seo } from "../components/ui";

/** Pricing / quote requests feed the same reviewed workflow as demos. */
export default function Pricing() {
  return (
    <>
      <Seo title="Pricing & quotes" description="Penny Perks POS is ₹12,000 per outlet per year plus a one-time ₹5,000 setup fee. Request pricing for POS, LMS early access or custom software." />
      <PageHero
        serifLead="clear pricing, no hidden fees —"
        title="Pricing & quotes"
        lead="Penny Perks POS: ₹12,000 per outlet per year, plus a one-time setup fee of ₹5,000 — including updates and support. Tell us what you need and we'll reply with a clear quote."
      />
      <section className="px-5 pb-10">
        <div className="mx-auto max-w-3xl">
          <DemoForm variant="pricing" />
        </div>
      </section>
    </>
  );
}
