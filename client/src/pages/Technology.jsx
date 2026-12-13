import { Reveal, SectionHeading, Seo, PageHero } from "../components/ui";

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
            <Reveal key={b.title}>
              <div className="card p-6 h-full">
                <span className="font-mono" style={{ color: "#FF6A1A" }}>0{i + 1}</span>
                <h2 className="font-display text-xl font-bold mt-3">{b.title}</h2>
                <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading serifLead="next up —" title="AI roadmap" />
          <p className="mb-6 max-w-3xl leading-relaxed" style={{ color: "#A3A09A" }}>
            Next, we&apos;re bringing AI into the tools our customers already use. The items below are{" "}
            <strong style={{ color: "#F5F3EE" }}>in development</strong> — they are not live features today.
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
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A09A" }}>{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="card p-8">
              <h2 className="font-display text-2xl font-black">How a typical setup looks</h2>
              <ol className="mt-5 grid gap-4 md:grid-cols-4 text-sm" style={{ color: "#A3A09A" }}>
                <li><span className="font-mono block text-base" style={{ color: "#FF6A1A" }}>1 · Outlet PC</span>POS installed on your own computer; billing works fully offline.</li>
                <li><span className="font-mono block text-base" style={{ color: "#FF6A1A" }}>2 · Counter & kitchen</span>Waiter phones send orders; KOTs print automatically.</li>
                <li><span className="font-mono block text-base" style={{ color: "#FF6A1A" }}>3 · Secure sync</span>When internet is available, records sync to the cloud over HTTPS.</li>
                <li><span className="font-mono block text-base" style={{ color: "#FF6A1A" }}>4 · Reports</span>GST-ready sales reports for the owner, backed up by our support team.</li>
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
