import Reveal from './Reveal';
import SplitText from './SplitText';

export default function PageHero({ title, lead, children, align = 'left', label = 'Penny Perks' }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] px-4 pb-16 pt-28 text-paper sm:px-8 md:pb-24 md:pt-36">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 55% 60% at 78% 8%, rgba(255,106,26,0.13), transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 20%, #000 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 20%, #000 20%, transparent 78%)',
        }}
      />
      <div className={`relative mx-auto max-w-[1320px] ${align === 'center' ? 'text-center' : ''}`}>
        <p className={`hud flex items-center gap-3 text-[#8A8A90] ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-penny" aria-hidden="true" />
          {label}
        </p>
        <Reveal>
          <h1 className="display mt-6 max-w-[1100px] text-[clamp(2.4rem,8vw,7rem)] text-paper">{title}</h1>
        </Reveal>
        {lead ? (
          <Reveal delay={0.05}>
            <SplitText
              as="p"
              stagger={12}
              className={`mt-6 max-w-[760px] text-[16px] leading-7 text-[#A6A6AC] md:mt-7 md:text-[18px] md:leading-8 ${align === 'center' ? 'mx-auto' : ''}`}
            >
              {lead}
            </SplitText>
          </Reveal>
        ) : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}
