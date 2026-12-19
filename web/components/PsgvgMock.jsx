/**
 * psgvg.in hero rebuilt in HTML/CSS from the supplied screenshot.
 * Decorative: the wrapper exposes an accessible label, the detailed
 * text inside is aria-hidden so it is treated like an image.
 */
export default function PsgvgMock({ className = '' }) {
  return (
    <div
      role="img"
      aria-label="psgvg.in — PSG Vishnugranthi dyslexia screening website"
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/10 bg-[#0d1238] ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-0 flex flex-col text-white">
        {/* navy hero background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#161b52] via-[#111646] to-[#0b0f30]" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 65% 45%, rgba(110,120,200,0.28), transparent 65%), radial-gradient(ellipse 40% 50% at 85% 80%, rgba(201,168,76,0.10), transparent 70%)' }} />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.5) 0.5px, transparent 0.5px)', backgroundSize: '4px 4px' }} />

        <div className="relative flex items-center justify-between border-b border-white/10 bg-[#0a0e2e]/80 px-[2%] py-[0.8%] text-[5px] tracking-wide text-white/60 sm:text-[7px]">
          <span className="truncate">PSG &amp; Sons&apos; Charities · A Day Care Centre for Special Children · Coimbatore</span>
          <span className="hidden shrink-0 items-center gap-3 md:flex">
            <span className="rounded-full border border-[#c9a84c] px-1.5 py-0.5 text-[#c9a84c]">EN</span>
            <span>தமிழ்</span>
            <span>School Login</span>
            <span>Admin Login</span>
          </span>
        </div>

        <div className="relative flex items-center justify-between gap-2 px-[2%] py-[1.2%]">
          <div className="flex min-w-0 items-center gap-2">
            <svg viewBox="0 0 40 40" className="h-5 w-5 shrink-0 text-white sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M20 2 38 20 20 38 2 20Z" />
              <text x="20" y="23" textAnchor="middle" fontSize="8" fill="currentColor" stroke="none" fontFamily="serif">PSG</text>
            </svg>
            <span className="h-5 w-5 shrink-0 rounded-sm bg-gradient-to-br from-[#e8a0c8] via-[#f2d27a] to-[#8fd0e8] sm:h-7 sm:w-7" />
            <span className="h-6 w-px bg-[#c9a84c]/70" />
            <div className="min-w-0">
              <p className="truncate font-serif text-[7px] leading-tight sm:text-[10px]">PSG Vishnugranthi</p>
              <p className="truncate text-[4px] tracking-[0.2em] text-white/60 sm:text-[6px]">DYSLEXIA SCREENING CENTRE</p>
            </div>
          </div>
          <div className="hidden items-center gap-3 text-[6px] text-white/70 md:flex lg:text-[7px]">
            <span>About</span><span>Our Founders</span><span>How It Works</span>
            <span className="rounded border border-[#c9a84c]/60 px-2 py-1 text-[#e6cf8f]">User Guide</span>
            <span className="rounded bg-[#c9a84c] px-2 py-1 font-medium text-[#1a1a2e]">Register School →</span>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 px-[2%] pb-[2%]">
          <div className="flex min-w-0 flex-1 flex-col justify-center pr-2">
            <span className="mb-[2%] inline-flex w-fit items-center gap-1 rounded-full border border-[#c9a84c]/60 px-2 py-0.5 text-[4px] tracking-[0.15em] text-[#e6cf8f] sm:text-[6px]">
              <span className="h-0.5 w-0.5 rounded-full bg-[#e6cf8f]" /> PSG VISHNUGRANTHI · OFFICIAL SCREENING
            </span>
            <p className="font-serif text-[clamp(0.9rem,4vw,2.6rem)] leading-none">D-early</p>
            <p className="mt-[1%] font-serif text-[clamp(0.5rem,2.2vw,1.4rem)] italic leading-tight text-[#e6cf8f]">Dyslexia Screening and Detection</p>
            <p className="mt-[2%] hidden max-w-[46ch] text-[5px] leading-[1.6] text-white/70 sm:block sm:text-[7px]">
              A compassionate, scientifically guided dyslexia screening tool designed to help parents and educators identify early signs.
            </p>
            <div className="mt-[3%] flex items-center gap-2">
              <span className="rounded-sm bg-[#c9a84c] px-3 py-1 text-[5px] font-medium text-[#1a1a2e] sm:text-[7px]">Register Your School →</span>
              <span className="rounded-sm border border-white/40 px-3 py-1 text-[5px] sm:text-[7px]">Learn More</span>
            </div>
          </div>

          <div className="flex w-[30%] shrink-0 flex-col items-end justify-between py-1">
            <div className="flex flex-col items-center">
              <svg viewBox="0 0 60 60" className="h-8 w-8 text-[#c9a84c]/70 sm:h-12 sm:w-12" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="30" cy="30" r="27" />
                <circle cx="30" cy="30" r="22" strokeDasharray="2 2" />
                <text x="30" y="26" textAnchor="middle" fontSize="10" fill="currentColor" stroke="none" fontFamily="serif">100</text>
                <text x="30" y="36" textAnchor="middle" fontSize="5" fill="currentColor" stroke="none" letterSpacing="1">YEARS</text>
                <text x="30" y="43" textAnchor="middle" fontSize="4" fill="currentColor" stroke="none">PSG</text>
              </svg>
              <p className="mt-1 text-center text-[3px] tracking-[0.18em] text-white/50 sm:text-[5px]">100 YEARS IN<br />NATION BUILDING</p>
            </div>
            <div className="flex gap-1.5">
              <div className="rounded border border-white/20 bg-white/5 px-2 py-1 text-center backdrop-blur-sm">
                <p className="font-serif text-[8px] text-[#e6cf8f] sm:text-[12px]">14</p>
                <p className="text-[3px] tracking-[0.12em] text-white/50 sm:text-[4px]">QUESTIONS</p>
              </div>
              <div className="rounded border border-white/20 bg-white/5 px-2 py-1 text-center backdrop-blur-sm">
                <p className="font-serif text-[8px] text-[#e6cf8f] sm:text-[12px]">5 min</p>
                <p className="text-[3px] tracking-[0.12em] text-white/50 sm:text-[4px]">DURATION</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-[2%] bg-[#f4f4f2]" style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0' }} />
      </div>
    </div>
  );
}
