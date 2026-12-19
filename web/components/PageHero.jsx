import Reveal from './Reveal';
import SplitText from './SplitText';

export default function PageHero({ title, lead, children, align = 'left' }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black px-4 pb-14 pt-24 text-paper md:px-6 md:pb-20 md:pt-32">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 75% 20%, rgba(159,196,255,0.10), transparent 70%)' }} />
      <div className={`relative mx-auto max-w-[1600px] ${align === 'center' ? 'text-center' : ''}`}>
        <Reveal>
          <h1 data-velocity className="display max-w-[1100px] text-[clamp(2.3rem,8vw,7.5rem)] text-paper">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.05}>
            <SplitText
              as="p"
              stagger={12}
              className={`mt-6 max-w-[760px] text-[17px] leading-8 text-[#B8B8B8] md:mt-7 md:text-[19px] ${align === 'center' ? 'mx-auto' : ''}`}
            >
              {lead}
            </SplitText>
          </Reveal>
        )}
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
