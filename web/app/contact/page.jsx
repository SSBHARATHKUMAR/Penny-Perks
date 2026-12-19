import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import DemoForm from '@/components/DemoForm';
import { COMPANY, META } from '@/lib/content';

export const metadata = {
  title: { absolute: META.contact.title },
  description: META.contact.description,
  alternates: { canonical: '/contact' },
};

const EMAILS = [
  { label: 'General', value: COMPANY.emails.hello, note: 'hello@' },
  { label: 'Sales', value: COMPANY.emails.sales, note: 'sales@' },
  { label: 'Careers', value: COMPANY.emails.careers, note: 'careers@' },
  { label: 'Support', value: COMPANY.emails.support, note: 'support@' },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's talk."
        lead="Tell us about your restaurant or campus. We'll reply with a time for a 20-minute demo."
      />

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="space-y-8">
              <div className="space-y-4 border-t border-white/10 pt-8">
                {EMAILS.map((e) => (
                  <div key={e.label}>
                    <p className="hud mb-2 text-[#777]">{e.label}</p>
                    <a className="inline-flex min-h-[44px] items-center text-[16px] text-[#CFCFCF] hover:text-white" href={`mailto:${e.value}`}>{e.value}</a>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-8">
                <p className="hud mb-2 text-[#777]">WhatsApp</p>
                <p className="text-[16px] text-[#CFCFCF]">[number]</p>
              </div>
              <div className="border-t border-white/10 pt-8">
                <p className="hud mb-2 text-[#777]">City</p>
                <p className="text-[16px] text-[#CFCFCF]">[City], Tamil Nadu</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="border border-white/10 bg-[#080808] p-6 sm:p-8">
              <DemoForm source="Contact page" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
