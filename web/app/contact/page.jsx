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
  { label: 'General', value: COMPANY.emails.help },
  { label: 'Careers', value: COMPANY.emails.hr },
];

const LEADERSHIP = [
  { label: 'CEO', value: COMPANY.emails.ceo },
  { label: 'Chair', value: COMPANY.emails.chair },
];

function EmailLink({ e }) {
  return (
    <div>
      <p className="hud mb-2 text-[#777]">{e.label}</p>
      <a className="inline-flex min-h-[48px] items-center text-[16px] text-[#CFCFCF] hover:text-white" href={`mailto:${e.value}`}>{e.value}</a>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's talk."
        lead="Tell us about your restaurant or campus. We'll reply with a time for a 20-minute demo."
      />

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="space-y-8">
              <div className="space-y-4 border-t border-white/10 pt-8">
                {EMAILS.map((e) => (
                  <EmailLink key={e.label} e={e} />
                ))}
              </div>
              <div className="border-t border-white/10 pt-8">
                <p className="hud mb-2 text-[#777]">Leadership</p>
                <div className="space-y-4">
                  {LEADERSHIP.map((e) => (
                    <EmailLink key={e.label} e={e} />
                  ))}
                </div>
              </div>
              <div className="border-t border-white/10 pt-8">
                <p className="hud mb-2 text-[#777]">WhatsApp</p>
                <p className="text-[16px] text-[#CFCFCF]">{COMPANY.whatsapp}</p>
                <div className="btn-row mt-4">
                  <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-md">
                    Chat on WhatsApp <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div className="border-t border-white/10 pt-8">
                <p className="hud mb-2 text-[#777]">Location</p>
                <p className="text-[16px] text-[#CFCFCF]">{COMPANY.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 sm:p-8">
              <DemoForm source="Contact page" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
