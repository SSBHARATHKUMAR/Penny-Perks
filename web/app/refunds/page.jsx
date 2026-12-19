import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { COMPANY } from '@/lib/content';

export const metadata = {
  title: 'Refund & cancellation',
  description: 'Refund and cancellation policy for Penny Perks products and services.',
  alternates: { canonical: '/refunds' },
};

export default function RefundsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Refund & cancellation" lead="How refunds and cancellations are handled for Penny Perks services." />
      <section className="bg-black text-paper section-pad">
        <div className="mx-auto max-w-[900px]">
          <Reveal>
            <div className="space-y-8 text-[16px] leading-8 text-[#C8C8C8]">
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Setup fee</h2>
                <p>The one-time setup fee covers installation, configuration, and onboarding. Refund eligibility for setup fees, if any, will be confirmed in writing in your service agreement.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">Subscription</h2>
                <p>Penny Perks POS is billed at ₹12,000 per outlet per year (plus the one-time setup fee). Subscription cancellation and refund terms will be confirmed in your service agreement.</p>
              </div>
              <div>
                <h2 className="text-[22px] font-medium text-paper tracking-[-0.01em] mb-3">How to request</h2>
                <p>For cancellation or refund requests, email <a className="text-paper underline underline-offset-4" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> with your business name, contact details, and the reason for the request. We&apos;ll respond with the next steps.</p>
              </div>
              <p className="text-[14px] text-[#777]">Last updated: 2026.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
