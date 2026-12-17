import { PageHero, Reveal, Seo } from "../components/ui";
import { COMPANY } from "../lib/content";

function LegalShell({ title, eyebrow, updated, children }) {
  return (
    <>
      <Seo title={title} description={`${title} — Penny Perks`} />
      <PageHero eyebrow={eyebrow} title={title} lead={`Last updated: ${updated}`} />
      <section className="px-5 pb-10">
        <div className="mx-auto max-w-3xl">
          <p
            className="rounded-xl px-4 py-3 text-sm mb-8"
            role="note"
            style={{ border: "1px solid #293449", color: "#BFDBFE", background: "#080B12" }}
          >
            Draft for company review: this wording must be reviewed by a qualified legal advisor
            (company secretary / counsel) before it is relied on publicly.
          </p>
          <Reveal>
            <div className="prose-legal space-y-6 leading-relaxed" style={{ color: "#C3D2E8" }}>
              {children}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const H = ({ children }) => (
  <h2 className="font-display text-2xl font-black pt-4" style={{ color: "#F4F7FC" }}>{children}</h2>
);

export function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" eyebrow="Privacy" updated="December 2026">
      <p>
        Penny Perks (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what
        personal data we collect when you use pennyperks.in, why we collect it, and the choices you
        have — in line with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).
      </p>
      <H>1. What we collect</H>
      <p>
        <strong style={{ color: "#F4F7FC" }}>Enquiry &amp; demo forms:</strong> name, business name, email,
        phone, city, business type and your message. <strong style={{ color: "#F4F7FC" }}>Internship
        applications:</strong> the details you submit, including your resume if you upload one.{" "}
        <strong style={{ color: "#F4F7FC" }}>Client accounts:</strong> name, email, company and account
        activity needed to run your dashboard. <strong style={{ color: "#F4F7FC" }}>Product data (POS):</strong>{" "}
        billing data for Penny Perks POS is stored on your outlet&apos;s own PC and synced securely; it
        remains your data.
      </p>
      <H>2. Why we collect it</H>
      <p>
        To respond to enquiries and demo requests, evaluate applications, provide and support our
        products, send transactional email (for example, application confirmations and account
        invitations), and meet legal obligations. We never sell customer data.
      </p>
      <H>3. Your rights under the DPDP Act, 2023</H>
      <p>
        You may request access to, correction of, or erasure of your personal data, and you may
        withdraw consent for optional communications. Write to{" "}
        <a className="font-semibold hover:text-[#60A5FA]" href={`mailto:${COMPANY.emails.general}`}>{COMPANY.emails.general}</a>{" "}
        and we will respond within a reasonable period. Where required, you may also approach the
        Data Protection Board of India.
      </p>
      <H>4. Cookies &amp; local storage</H>
      <p>
        We use only cookies/storage needed for the site and logins to work (for example, keeping you
        signed in to your dashboard). We do not use advertising trackers.
      </p>
      <H>5. Sharing &amp; retention</H>
      <p>
        We share data only with service providers needed to operate the site and products (such as
        email delivery), or where required by law. We keep personal data only as long as needed for
        the purposes above, then delete or anonymise it.
      </p>
      <H>6. Security</H>
      <p>
        We apply industry-standard authentication, hashed passwords, role-based access and HTTPS
        encryption in transit. No system is completely secure, but we work to protect the data in our care.
      </p>
      <H>7. Children</H>
      <p>
        Our website is intended for businesses and educational institutions. Where our software is
        used by schools, the institution controls how student data is handled through their own logins.
      </p>
      <H>8. Contact</H>
      <p>
        Questions about privacy: {COMPANY.emails.general}. Penny Perks is a Udyam-registered MSME (
        {COMPANY.udyam}) registered with StartupTN ({COMPANY.startupTn}).
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell title="Terms of Service" eyebrow="Legal" updated="December 2026">
      <p>
        By using pennyperks.in you agree to these terms. If you buy Penny Perks POS or another Penny
        Perks product, the order/licence terms confirmed with you at purchase also apply.
      </p>
      <H>1. The website</H>
      <p>
        Content on this site is general information about Penny Perks products and services. Product
        features, pricing and availability may change; the price confirmed at purchase applies to your order.
      </p>
      <H>2. Acceptable use</H>
      <p>
        Please do not misuse this site — for example, submitting false information, attempting to
        access accounts that are not yours, or uploading malicious files through our forms. Submitted
        application and enquiry details should be your own.
      </p>
      <H>3. Accounts</H>
      <p>
        Client and admin accounts are issued to named users. Keep your credentials private, use a
        strong password, and tell us immediately if you suspect unauthorised access. We may suspend
        accounts that misuse the service.
      </p>
      <H>4. Intellectual property</H>
      <p>
        Penny Perks software, branding and site content are owned by Penny Perks or its licensors.
        Nothing on this site grants you rights to our software beyond a licence you purchase.
      </p>
      <H>5. No warranties</H>
      <p>
        The website is provided &ldquo;as is&rdquo; without warranties of any kind. Product-specific
        service levels, where offered, are those agreed with you in writing.
      </p>
      <H>6. Limitation of liability</H>
      <p>
        To the extent permitted by law, Penny Perks is not liable for indirect or consequential loss
        arising from use of this website.
      </p>
      <H>7. Governing law</H>
      <p>These terms are governed by the laws of India.</p>
      <H>8. Contact</H>
      <p>
        Questions: <a className="font-semibold hover:text-[#60A5FA]" href={`mailto:${COMPANY.emails.general}`}>{COMPANY.emails.general}</a>
      </p>
    </LegalShell>
  );
}

export function RefundsPage() {
  return (
    <LegalShell title="Refund & Cancellation Policy" eyebrow="Legal" updated="December 2026">
      <p>
        This policy applies to paid Penny Perks products and services (for example, Penny Perks POS
        subscriptions: ₹12,000 per outlet per year plus a one-time ₹5,000 setup fee) purchased from us.
      </p>
      <H>1. Subscriptions</H>
      <p>
        Yearly subscriptions cover a fixed term from activation. You may cancel renewal at any time;
        cancelling stops future terms and does not automatically refund the current term, except as
        described below.
      </p>
      <H>2. Refunds</H>
      <p>
        If we are unable to activate your subscription because of a fault on our side, and we cannot
        resolve it within a reasonable time after you report it, you may request a refund of the
        undelivered portion. Approved refunds are returned to the original payment method; processing
        time depends on your bank/payment provider.
      </p>
      <H>3. Setup fee</H>
      <p>
        The one-time setup fee covers installation and staff training already delivered, and is
        generally non-refundable once setup work has begun, except where setup was never provided.
      </p>
      <H>4. How to request</H>
      <p>
        Email <a className="font-semibold hover:text-[#60A5FA]" href={`mailto:${COMPANY.emails.sales}`}>{COMPANY.emails.sales}</a>{" "}
        with your business name, invoice/order details and the reason. We will confirm the outcome by email.
      </p>
      <H>5. Chargebacks &amp; disputes</H>
      <p>
        Please contact us first about any billing issue — we usually resolve genuine errors quickly
        without needing a bank dispute.
      </p>
      <H>6. Changes</H>
      <p>We may update this policy; material changes will be posted here with a new date.</p>
    </LegalShell>
  );
}

export default PrivacyPage;
