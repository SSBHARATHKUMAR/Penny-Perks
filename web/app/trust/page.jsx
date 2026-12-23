import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Link from 'next/link';
import { COMPANY, SUPPORTED_BY } from '@/lib/content';

export const metadata = {
  title: 'Trust · Penny Perks',
  description: 'How Penny Perks handles your data: billing data stays on your PC and syncs securely. We never sell customer data.',
  alternates: { canonical: '/trust' },
};

export default function TrustPage() {
  return (
    <>
      <PageHero title="Trust" />

      <section className="section-pad border-b border-white/10 bg-black text-paper">
        <div className="mx-auto max-w-[1320px]">
          <Reveal>
            <h2 className="display max-w-[16ch] text-[clamp(1.9rem,4.6vw,4.2rem)]">Your data stays yours.</h2>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-8 text-[#B8B8B8]">
              Billing data is stored on your own PC and synced securely. Logins use industry-standard authentication. We never sell customer data.
            </p>
            <Link href="/privacy" className="mt-7 inline-flex min-h-[48px] items-center border-b border-white/30 pb-0.5 text-[15px] hover:border-white">
              Privacy Policy <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto grid max-w-[1320px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
              <h2 className="hud mb-4 text-[#777]">Registration</h2>
              <p className="text-[22px] font-medium tracking-[-0.02em]">Udyam MSME</p>
              <p className="mt-3 text-[15px] text-[#AFAFAF]">{COMPANY.udyam}</p>
            </div>
          </Reveal>
          <Reveal delay={0.03}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
              <h2 className="hud mb-4 text-[#777]">Registration</h2>
              <p className="text-[22px] font-medium tracking-[-0.02em]">StartupTN</p>
              <p className="mt-3 text-[15px] text-[#AFAFAF]">{COMPANY.startupTN}</p>
            </div>
          </Reveal>
          {/* StartupTN already has its own registration card above. */}
          {SUPPORTED_BY.filter((s) => s.logo && s.name !== 'StartupTN').map((s, i) => (
            <Reveal key={s.name} delay={0.06 + i * 0.03}>
              <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
                <h2 className="hud mb-4 text-[#777]">Supported by</h2>
                <img src={s.logo} alt={s.name} width={120} height={32} loading="lazy" className="mb-4 h-8 w-auto object-contain opacity-90 grayscale" />
                <p className="text-[20px] font-medium tracking-[-0.02em]">{s.name}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
