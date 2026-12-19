import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { COMPANY } from '@/lib/content';

export const metadata = {
  title: 'Terms',
  description: 'Terms of use for the Penny Perks website and services.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms" lead="The terms for using the Penny Perks website." />
      <section className="bg-black text-paper section-pad">
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <div className="space-y-8 text-[16px] leading-8 text-[#C8C8C8]">
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">About Penny Perks</h2>
                <p>Penny Perks ({COMPANY.domain}) is a Udyam-registered MSME ({COMPANY.udyam}), registered with StartupTN ({COMPANY.startupTN}), based in {COMPANY.location}.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Using this website</h2>
                <p>This website provides information about Penny Perks products and services. You may use it for lawful purposes only. We may update or change the website content at any time.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Products and pricing</h2>
                <p>Product features, availability, and pricing shown on this website are provided for information and may change. Final commercial terms are confirmed in writing before purchase. Penny Perks POS pricing is ₹12,000 per outlet per year plus a one-time setup fee of ₹5,000, unless otherwise agreed in writing.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Intellectual property</h2>
                <p>The Penny Perks name, logo, and website content belong to Penny Perks unless stated otherwise. You may not use them without written permission.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Contact</h2>
                <p>Questions about these terms? Email <a className="text-paper underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
              </div>
              <p className="text-[14px] text-[#777]">Last updated: 2026.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
