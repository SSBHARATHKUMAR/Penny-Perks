import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ImageSlot from '@/components/ImageSlot';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES, META } from '@/lib/content';

export const metadata = {
  title: { absolute: META.services.title },
  description: META.services.description,
  alternates: { canonical: '/services' },
};

const VISUALS = [
  { img: '/images/dashboard-devices.jpg', alt: 'Penny Perks dashboard shown across devices' },
  { slot: 'court-display', alt: 'DRAT Chennai admin panel sign-in for the court display system' },
  { img: '/images/workflow-devices.jpg', alt: 'Penny Perks business workflow across devices' },
];

function ServiceVisual({ index }) {
  const v = VISUALS[index];
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113]">
      {v.img ? (
        <div className="absolute inset-0" data-mask data-mask-src={v.img}>
          <Image src={v.img} alt={v.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover opacity-70 grayscale" />
        </div>
      ) : (
        <ImageSlot slot={v.slot} rounded="rounded-none" className="absolute inset-0" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={<>Custom software, <span className="text-[#8A8A8A]">built the way we build our own.</span></>}
        lead="Alongside our products, we design and build software for institutions and businesses."
      />

      <section className="section-pad bg-black text-paper">
        <div className="mx-auto max-w-[1320px] border-t border-white/10">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no}>
              <div className="group relative grid items-start gap-8 border-b border-white/10 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                <div className="god-ray" aria-hidden="true" />
                <div className="relative">
                  <p className="hud mb-5 text-[14px] text-[#777] ">{s.no}</p>
                  <h2 className="display text-[clamp(1.9rem,5.2vw,4.8rem)] text-paper">{s.title}</h2>
                  <p className="mt-6 max-w-[62ch] text-[16px] leading-8 text-[#AFAFAF] sm:text-[17px]">{s.text}</p>
                </div>
                <div className="relative min-h-[220px] lg:min-h-[280px]" data-velocity data-velocity-blur>
                  <ServiceVisual index={i} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-[1320px]">
          <div className="btn-row"><Link href="/contact" className="btn btn-primary btn-md">Tell us what you need <span className="arrow" aria-hidden="true">→</span></Link></div>
        </div>
      </section>
    </>
  );
}
