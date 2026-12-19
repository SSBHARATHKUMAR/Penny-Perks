import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
import PsgvgMock from '@/components/PsgvgMock';

export const metadata = {
  title: 'Customers · Penny Perks',
  description: 'Work by Penny Perks: psgvg.in for PSG & Sons Charities and display boards for DRAT and DRT, Chennai.',
  alternates: { canonical: '/customers' },
};

function withChips(text) {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith('[') ? <Placeholder key={i}>{part}</Placeholder> : part
  );
}

const CASES = [
  {
    name: "psgvg.in for PSG & Sons' Charities",
    place: 'Coimbatore',
    category: 'Web platform',
    href: 'https://psgvg.in',
    challenge: 'Schools needed a fast way to screen children for dyslexia. [confirm wording with client]',
    solution: 'A web platform that screens a child in about 5 minutes, in English or Tamil. Separate logins for administrators, schools, teachers and students. Online subscription payments. Emailed PDF reports.',
    result: '[Add schools onboarded or screenings done, if the client allows]',
  },
  {
    name: 'Display boards for DRAT and DRT, Chennai',
    place: 'Chennai',
    category: 'Display systems',
    href: null,
    challenge: 'Advocates and litigants crowded the courtroom to find out when their matter was up. [confirm]',
    solution: "Digital cause-list boards showing the day's cause list and which matter is being heard. [confirm features against what was delivered]",
    result: '[Number of screens, installation year, photo, and permission to name the tribunals]',
  },
];

export default function CustomersPage() {
  return (
    <>
      <PageHero title="Customers" />

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto max-w-[1600px] space-y-16 sm:space-y-24">
          {CASES.map((c) => (
            <Reveal key={c.name}>
              <article className="grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                <div>
                  <div className="mb-6 flex flex-wrap items-center gap-4">
                    <span className="hud text-[#777]">{c.place}</span>
                    <span className="h-4 w-px bg-white/20" aria-hidden="true" />
                    <span className="hud text-[#777]">{c.category}</span>
                  </div>
                  <h2 className="display mb-8 max-w-[22ch] text-[clamp(1.8rem,4.4vw,4rem)]">{c.name}</h2>
                  <div className="grid gap-6 sm:grid-cols-3">
                    <div>
                      <h3 className="hud mb-3 text-[#777]">Challenge</h3>
                      <p className="text-[16px] leading-7 text-[#AFAFAF]">{withChips(c.challenge)}</p>
                    </div>
                    <div>
                      <h3 className="hud mb-3 text-[#777]">Solution</h3>
                      <p className="text-[16px] leading-7 text-[#AFAFAF]">{withChips(c.solution)}</p>
                    </div>
                    <div>
                      <h3 className="hud mb-3 text-[#777]">Result</h3>
                      <p className="text-[16px] leading-7 text-[#E0E0E0]">{withChips(c.result)}</p>
                    </div>
                  </div>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[44px] items-center gap-3 border-b border-white/30 pb-0.5 text-[14px] text-paper transition-colors hover:border-white">
                      Visit site <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
                <div className="flex min-h-[260px] flex-col justify-between border border-white/10 bg-[#0A0A0A] p-6 sm:min-h-[340px]">
                  <div className="flex items-center justify-between">
                    <span className="hud text-[#666]">{c.category}</span>
                    <span className="hud text-[#666]">{c.place}</span>
                  </div>
                  {c.href ? <PsgvgMock className="mt-6" /> : <Placeholder>[Add: project photo]</Placeholder>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
