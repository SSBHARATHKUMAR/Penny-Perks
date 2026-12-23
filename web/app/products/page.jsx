import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { POS, LMS, FUTURE } from '@/lib/content';

export const metadata = {
  title: 'Products',
  description: 'Penny Perks products: a restaurant POS live in 5 outlets and a library management system coming in 2027.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Products" />

      <section className="bg-black text-paper section-pad">
        <div className="mx-auto grid max-w-[1320px] gap-6 lg:grid-cols-2">
          <Reveal>
            <Link href="/products/pos" className="group block h-full rounded-2xl border border-white/[0.08] bg-[#111113] p-8 transition-colors hover:border-white/25 sm:p-10">
              <span className="hud text-[14px] text-[#777] ">{POS.badge}</span>
              <h2 className="display mt-8 text-[clamp(1.9rem,4.5vw,4rem)]">{POS.name}</h2>
              <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-[#B8B8B8]">{POS.tagline}</p>
              <p className="mt-5 text-[14px] italic text-[#8A8A8A]">{POS.keywords.join(' · ')}</p>
              <span className="mt-8 inline-flex items-center gap-3 text-[14px]">See it in action <span className="arrow transition-transform duration-300 group-hover:translate-x-2">→</span></span>
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <Link href="/products/lms" className="group block h-full rounded-2xl border border-white/[0.08] bg-[#111113] p-8 transition-colors hover:border-white/25 sm:p-10">
              <span className="hud text-[14px] text-[#777] ">{LMS.badge}</span>
              <h2 className="display mt-8 text-[clamp(1.9rem,4.5vw,4rem)]">{LMS.name}</h2>
              <p className="mt-6 max-w-[520px] text-[16px] leading-7 text-[#B8B8B8]">{LMS.tagline}</p>
              <p className="mt-5 text-[14px] italic text-[#8A8A8A]">{LMS.keywords.join(' · ')}</p>
              <span className="mt-8 inline-flex items-center gap-3 text-[14px]">See it in action <span className="arrow transition-transform duration-300 group-hover:translate-x-2">→</span></span>
            </Link>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 max-w-[1320px]">
          <h2 className="hud mb-6 text-[#8A8A8A]">What&apos;s next</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {FUTURE.map((f) => (
              <Reveal key={f.name}>
                <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-[18px] font-medium tracking-[-0.02em]">{f.name}</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#777]" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3" /></svg>
                  </div>
                  <p className="hud text-[14px] text-[#888] ">{f.status}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
