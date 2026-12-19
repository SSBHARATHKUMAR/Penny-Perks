import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import Placeholder from '@/components/Placeholder';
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
  { img: null, alt: 'Court cause-list display board' },
  { img: '/images/workflow-devices.jpg', alt: 'Penny Perks business workflow across devices' },
];

function ServiceVisual({ index }) {
  const v = VISUALS[index];
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden border border-white/10 bg-[#0A0A0A]">
      {v.img ? (
        <div className="absolute inset-0" data-mask data-mask-src={v.img}>
          <Image src={v.img} alt={v.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover opacity-70 grayscale" />
        </div>
      ) : (
        <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(159,196,255,0.16), transparent 55%)' }} />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      {!v.img && (
        <div className="relative flex h-full min-h-[220px] items-end p-6">
          <Placeholder>[Add: screenshot]</Placeholder>
        </div>
      )}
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
        <div className="mx-auto max-w-[1600px] border-t border-white/10">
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
        <div className="mx-auto mt-10 max-w-[1600px]">
          <Link href="/contact" className="pill pill-solid">Tell us what you need <span className="arrow" aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
