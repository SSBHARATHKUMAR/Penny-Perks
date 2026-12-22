import { Link } from "react-router-dom";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";
import { COMPANY } from "../lib/content";

const PRACTICES = [
  {
    title: "Your data stays yours",
    text: "Penny Perks POS billing data is stored on your outlet's own PC and synced securely. We never sell customer data.",
  },
  {
    title: "Secure logins",
    text: "Website and dashboard logins use industry-standard authentication (JWT), with passwords stored hashed — never in plain text.",
  },
  {
    title: "Role-based access",
    text: "Administrators, clients and staff each see only their own data. Access rules are enforced on the server, not just hidden in the interface.",
  },
  {
    title: "Encryption in transit",
    text: "Connections to pennyperks.in use HTTPS, so data moving between you and our servers is encrypted in transit.",
  },
  {
    title: "Careful file handling",
    text: "Resumes and request attachments are size- and type-checked, and application resumes are downloadable only by authorised administrators.",
  },
  {
    title: "Honest claims",
    text: "We only list practices we actually follow, and we label anything still in development as such. See our Privacy Policy for how personal data is handled under India's DPDP Act, 2023.",
  },
];

export default function Trust() {
  return (
    <>
      <Seo title="Trust and security" description="Your data stays yours. Billing data is stored on your own PC and synced securely; logins use industry-standard authentication with role-based access." />
      <PageHero
        serifLead="your data stays yours —"
        title="Trust & security"
        lead="Billing data is stored on your own PC and synced securely. Logins are protected with industry-standard authentication. We never sell customer data."
      />
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Practices we follow today" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICES.map((p, i) => (
              <Reveal key={p.title}>
                <div className="card p-6 h-full">
                  <span className="type-numeric text-sm" style={{ color: "#D4D4D4", fontWeight: 600 }}>0{i + 1}</span>
                  <h2 className="type-card-title mt-3">{p.title}</h2>
                  <p className="mt-2 leading-relaxed" style={{ color: "#A3A3A3" }}>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <div className="card p-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="leading-relaxed" style={{ color: "#A3A3A3" }}>
                Read the detail in our{" "}
                <Link to="/privacy" className="font-semibold hover:text-[#FFFFFF]">Privacy Policy</Link>{" "}
                (DPDP Act, 2023) and{" "}
                <Link to="/terms" className="font-semibold hover:text-[#FFFFFF]">Terms of Service</Link>.
                Security question? Email{" "}
                <a className="font-semibold hover:text-[#FFFFFF]" href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a>.
              </p>
              <Link to="/contact" className="btn-primary shrink-0">Talk to us</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
