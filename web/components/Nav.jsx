'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import SoundToggle from './SoundToggle';

// Top bar: logo · Products · Services · Customers · Company · Sound · menu (mobile).
// Solutions pages live inside the Products mega-menu (and the footer), never as
// a top-level item.
const MENUS = [
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    blurb: 'Offline-first software for restaurant counters and campus libraries.',
    items: [
      { code: 'PP-01', name: 'Penny Perks POS', note: 'Offline billing, waiter app, KOT, GST reports.', href: '/products/pos' },
      { code: 'PP-02', name: 'Penny Perks LMS', note: 'Library management for schools and colleges. Coming 2027.', href: '/products/lms' },
      { code: 'ALL', name: 'All products', note: 'The full Penny Perks stack.', href: '/products' },
      { code: 'R-01', name: 'Restaurants and cafés', note: 'Billing that keeps going when the internet does not.', href: '/solutions/restaurants' },
      { code: 'E-01', name: 'Schools and colleges', note: 'Libraries without registers. Coming 2027.', href: '/solutions/education' },
      { code: 'S-ALL', name: 'All industries', note: 'Every industry we serve.', href: '/solutions' },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    href: '/about',
    blurb: 'Nine engineers in Tamil Nadu. A local team with a direct line.',
    items: [
      { code: 'C-01', name: 'About', note: 'Software for businesses big software forgot.', href: '/about' },
      { code: 'C-02', name: 'Team', note: 'The people who build and support it.', href: '/team' },
      { code: 'C-03', name: 'Careers', note: 'Build software small businesses actually love.', href: '/careers' },
      { code: 'C-04', name: 'Contact', note: 'Book a demo or write to us.', href: '/contact' },
    ],
  },
];

const TOP_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Customers', href: '/customers' },
];

export default function Nav() {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const burgerRef = useRef(null);
  const overlayRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [accordion, setAccordion] = useState(null);
  const [origin, setOrigin] = useState({ x: '92%', y: '4%' });
  const [scrolled, setScrolled] = useState(false);

  // Close everything on navigation.
  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
    setAccordion(null);
  }, [pathname]);

  // Scrolled state (throttled to one read per frame) + light-band detection.
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 24);
      const zones = document.querySelectorAll('[data-nav-light="true"]');
      let near = false;
      zones.forEach((z) => {
        const r = z.getBoundingClientRect();
        if (r.top < 80 && r.bottom > 0) near = true;
      });
      document.documentElement.classList.toggle('nav-light', near);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.documentElement.classList.remove('nav-light');
    };
  }, []);

  // Escape closes; Tab is trapped inside the open mobile menu.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        const wasOpen = open;
        setOpen(false);
        setOpenMenu(null);
        if (wasOpen) requestAnimationFrame(() => burgerRef.current?.focus({ preventScroll: true }));
        return;
      }
      if (e.key !== 'Tab' || !open) return;
      const overlay = overlayRef.current;
      if (!overlay) return;
      const nodes = [burgerRef.current, ...Array.from(overlay.querySelectorAll('a[href], button:not([disabled])'))]
        .filter((n) => n && n.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !nodes.includes(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !nodes.includes(active)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    if (open) {
      window.__lenis?.stop();
      main?.setAttribute('inert', '');
      footer?.setAttribute('inert', '');
      const id = setTimeout(() => {
        const first = document.querySelector('#mobile-nav .menu-link');
        if (first) first.focus({ preventScroll: true });
      }, 320);
      return () => {
        clearTimeout(id);
        main?.removeAttribute('inert');
        footer?.removeAttribute('inert');
        window.__lenis?.start();
      };
    }
    main?.removeAttribute('inert');
    footer?.removeAttribute('inert');
    window.__lenis?.start();
    document.body.classList.remove('menu-open');
  }, [open]);

  const toggleMenu = () => {
    const r = burgerRef.current?.getBoundingClientRect();
    if (r) setOrigin({ x: `${Math.round(r.left + r.width / 2)}px`, y: `${Math.round(r.top + r.height / 2)}px` });
    setOpen((v) => !v);
    setOpenMenu(null);
  };

  // Desktop parent menu buttons: hover/focus opens; click keeps it open on
  // pointer-fine devices (and keyboard activation), toggles on touch.
  const toggleDesktopMenu = (e, id) => {
    if (e.detail === 0) {
      setOpenMenu(id);
      return;
    }
    let fine = false;
    try { fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches; } catch { /* ignore */ }
    if (fine) {
      setOpenMenu(id);
      return;
    }
    setOpenMenu((v) => (v === id ? null : id));
  };

  // Click/tap outside the header closes an open mega-menu (touch tablets).
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [openMenu]);

  const onHeaderBlur = (e) => {
    if (!headerRef.current?.contains(e.relatedTarget)) setOpenMenu(null);
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenMenu(null)}
        onBlur={onHeaderBlur}
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          scrolled || openMenu || open
            ? 'border-b border-white/[0.08] bg-[#0A0A0B]/78 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="nav-bar relative mx-auto flex h-14 max-w-[1320px] items-center justify-between px-4 sm:px-6 md:h-16 md:px-8">
          <Link href="/" className="flex min-h-[48px] min-w-[48px] shrink-0 items-center gap-3" aria-label="Penny Perks home">
            <Image src="/images/logo-pp.png" alt="" width={84} height={28} className="pp-logo h-6 w-auto md:h-7" priority />
            <span className="hidden text-[15px] font-medium tracking-[-0.01em] text-paper sm:inline">Penny Perks</span>
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex" aria-label="Primary">
            <button
              type="button"
              className="nav-link inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-4 text-[14px] text-[#C9C9CE] hover:text-white"
              aria-expanded={openMenu === 'products'}
              aria-controls="mega-products"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpenMenu('products'); }}
              onFocus={() => setOpenMenu('products')}
              onClick={(e) => toggleDesktopMenu(e, 'products')}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowDown') return;
                e.preventDefault();
                setOpenMenu('products');
                requestAnimationFrame(() => {
                  document.getElementById('mega-products')?.querySelector('a')?.focus();
                });
              }}
            >
              Products
              <span className={`text-[9px] transition-transform duration-300 ${openMenu === 'products' ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
            </button>
            <Link href="/services" className="nav-link inline-flex min-h-[48px] items-center rounded-full px-4 text-[14px] text-[#C9C9CE] hover:text-white">
              Services
            </Link>
            <Link href="/customers" className="nav-link inline-flex min-h-[48px] items-center rounded-full px-4 text-[14px] text-[#C9C9CE] hover:text-white">
              Customers
            </Link>
            <button
              type="button"
              className="nav-link inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-4 text-[14px] text-[#C9C9CE] hover:text-white"
              aria-expanded={openMenu === 'company'}
              aria-controls="mega-company"
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpenMenu('company'); }}
              onFocus={() => setOpenMenu('company')}
              onClick={(e) => toggleDesktopMenu(e, 'company')}
              onKeyDown={(e) => {
                if (e.key !== 'ArrowDown') return;
                e.preventDefault();
                setOpenMenu('company');
                requestAnimationFrame(() => {
                  document.getElementById('mega-company')?.querySelector('a')?.focus();
                });
              }}
            >
              Company
              <span className={`text-[9px] transition-transform duration-300 ${openMenu === 'company' ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
            </button>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <SoundToggle />
            <button
              ref={burgerRef}
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-paper backdrop-blur-md lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={toggleMenu}
            >
              <span className="nav-burger flex flex-col gap-1" aria-hidden="true">
                <span className={`block h-px w-4 bg-white transition ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`block h-px w-4 bg-white transition ${open ? 'opacity-0' : ''}`} />
                <span className={`block h-px w-4 bg-white transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Desktop mega panels */}
        {MENUS.map((m) => (
          <div
            key={m.id}
            id={`mega-${m.id}`}
            className={`mega-panel hidden lg:block ${openMenu === m.id ? 'open' : ''}`}
            aria-hidden={openMenu !== m.id}
          >
            <div className="border-b border-white/[0.08] bg-[#0C0C0E] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
              <div className="mx-auto grid max-w-[1320px] gap-10 px-8 py-9 lg:grid-cols-[0.8fr_1.6fr]">
                <div>
                  <p className="hud text-penny">Menu · {m.label}</p>
                  <p className="mt-4 max-w-[28ch] text-[15px] leading-6 text-[#A6A6AC]">{m.blurb}</p>
                  <Link href={m.href} className="mt-7 inline-flex min-h-[48px] items-center gap-2 border-b border-white/20 pb-1 text-[14px] text-paper">
                    Overview <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {m.items.map((it, i) => (
                    <Link
                      key={it.href + it.name}
                      href={it.href}
                      className="mega-item group flex items-start gap-4 rounded-xl border border-transparent p-4 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                      style={{ '--i': i }}
                      tabIndex={openMenu === m.id ? 0 : -1}
                    >
                      <span className="hud mt-0.5 shrink-0 text-penny">{it.code}</span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium text-paper">{it.name}</span>
                        <span className="mt-1 block text-[14px] leading-5 text-[#8F8F96]">{it.note}</span>
                      </span>
                      <span className="ml-auto mt-0.5 shrink-0 text-[#666] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </header>

      {/* Mobile / tablet overlay */}
      <div
        id="mobile-nav"
        ref={overlayRef}
        className={`menu-overlay lg:hidden ${open ? 'open' : ''}`}
        style={{ '--menu-x': origin.x, '--menu-y': origin.y }}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="flex h-[100dvh] flex-col overflow-y-auto px-4 pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] sm:px-6">
          <nav aria-label="Mobile primary" className="flex flex-col">
            {[
              { kind: 'menu', m: MENUS.find((x) => x.id === 'products') },
              { kind: 'link', link: TOP_LINKS[0] },
              { kind: 'link', link: TOP_LINKS[1] },
              { kind: 'menu', m: MENUS.find((x) => x.id === 'company') },
            ].map((entry, gi) =>
              entry.kind === 'link' ? (
                <Link
                  key={entry.link.href}
                  href={entry.link.href}
                  className="menu-link flex min-h-[60px] items-center border-b border-white/10 py-2"
                  style={{ '--i': gi }}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="display text-[clamp(1.8rem,7vw,2.6rem)] text-paper">{entry.link.label}</span>
                </Link>
              ) : (
                <div key={entry.m.id} className="border-b border-white/10">
                  <button
                    type="button"
                    className="menu-link flex min-h-[60px] w-full items-center justify-between gap-4 py-2 text-left"
                    style={{ '--i': gi }}
                    onClick={() => setAccordion((a) => (a === entry.m.id ? null : entry.m.id))}
                    aria-expanded={accordion === entry.m.id}
                    aria-controls={`mobile-${entry.m.id}`}
                    tabIndex={open ? 0 : -1}
                  >
                    <span className="display text-[clamp(1.8rem,7vw,2.6rem)] text-paper">{entry.m.label}</span>
                    <span className={`text-xl leading-none text-[#777] transition-transform duration-300 ${accordion === entry.m.id ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                  </button>
                  <div id={`mobile-${entry.m.id}`} className={accordion === entry.m.id ? 'block pb-4' : 'hidden'}>
                    {entry.m.items.map((it) => (
                      <Link
                        key={it.href + it.name}
                        href={it.href}
                        className="flex min-h-[48px] items-center gap-3 py-2 pl-1 text-[16px] text-[#B9B9BE]"
                        tabIndex={open ? 0 : -1}
                      >
                        <span className="hud w-12 shrink-0 whitespace-nowrap text-[11px] text-penny">{it.code}</span>
                        {it.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            )}
          </nav>
          <div className="btn-row mt-8">
            <div className="btn-slot menu-link" style={{ '--i': 4 }}>
              <Link href="/contact" className="btn btn-primary btn-md" tabIndex={open ? 0 : -1}>
                Book a demo <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="btn-slot menu-link" style={{ '--i': 5 }}>
              <Link href="/contact" className="btn btn-secondary btn-md" tabIndex={open ? 0 : -1}>
                Contact <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
