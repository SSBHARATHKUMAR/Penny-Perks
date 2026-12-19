import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { COMPANY } from '@/lib/content';

export const metadata = {
  title: 'Privacy policy',
  description: 'Privacy policy for Penny Perks. How we handle personal information in line with the DPDP Act 2023.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" lead="How Penny Perks collects, uses, and protects personal information." />
      <section className="bg-black text-paper section-pad">
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <div className="space-y-8 text-[16px] leading-8 text-[#C8C8C8]">
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Who we are</h2>
                <p>Penny Perks ({COMPANY.domain}) is a Udyam-registered MSME ({COMPANY.udyam}) based in {COMPANY.location}. For privacy questions, contact us at <a className="text-paper underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">What we collect</h2>
                <p>When you contact us or book a demo, we may collect your name, business name, business type, phone number, city, email address, and the message you send. If you email us, we receive the information in your email.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">How we use it</h2>
                <p>We use this information to respond to your enquiry, schedule demos, provide support, and communicate about the product or service you asked about. We do not sell your personal information.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">DPDP Act 2023</h2>
                <p>We aim to handle personal data in line with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act). You may request access, correction, or deletion of your personal information by emailing <a className="text-paper underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Data storage & security</h2>
                <p>We take reasonable steps to protect the information you share with us. No method of transmission or storage is completely secure, and we will continue to improve our safeguards.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Changes</h2>
                <p>We may update this policy from time to time. The latest version will be published on this page.</p>
              </div>
              <p className="text-[14px] text-[#777]">Last updated: 2026.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
