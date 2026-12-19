'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/content';
import ScrambleText from '@/lib/scramble';

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const zones = document.querySelectorAll('[data-nav-light="true"]');
      let near = false;
      zones.forEach((z) => {
        const r = z.getBoundingClientRect();
        if (r.top < 80 && r.bottom > 0) near = true;
      });
      document.documentElement.classList.toggle('nav-light', near);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.documentElement.classList.remove('nav-light');
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open ? 'border-b border-white/10 bg-black/70 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4 md:h-16 md:px-6">
          <Link href="/" className="flex min-h-[44px] min-w-[44px] shrink-0 items-center gap-3" aria-label="Penny Perks home">
            <Image src="/images/logo-pp.png" alt="" width={84} height={28} className="pp-logo h-7 w-auto" priority />
            <span className="hidden font-sans text-[15px] font-medium tracking-[-0.01em] text-paper sm:inline">
              Penny Perks
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href.split('/').slice(0, 2).join('/')));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center text-[14px] tracking-[0.01em] transition-colors hover:text-white ${active ? 'text-white' : 'text-[#b8b8b8]'}`}
                >
                  <ScrambleText text={item.label} />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <span className="hud hidden text-[14px] text-[#8A8A8A] md:inline " aria-label="Language">EN</span>
            <Link href="/contact" className="pill pill-solid !px-4 !py-2 !text-[14px] md:!px-5 md:!py-2.5">
              Book a demo <span className="arrow hidden sm:inline" aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-paper backdrop-blur-md lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className={`block h-px w-4 bg-white transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`block h-px w-4 bg-white transition ${open ? 'opacity-0' : ''}`} />
                <span className={`block h-px w-4 bg-white transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col justify-end px-6 pb-10 pt-24">
          <nav className="flex flex-col" aria-label="Mobile primary">
            {NAV.map((item, i) => (
              <Link key={item.href} href={item.href} className="group flex min-h-[56px] items-center gap-4 border-b border-white/10 py-2">
                <span className="hud text-[14px] text-[#777]">0{i + 1}</span>
                <span className="font-sans text-[clamp(1.8rem,7vw,3rem)] font-medium tracking-[-0.03em] text-paper group-hover:text-white">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="hud rounded-full border border-white/10 px-4 py-3 text-[14px] text-[#666] ">EN</span>
            <Link href="/contact" className="pill pill-solid ml-auto">
              Book a demo <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
