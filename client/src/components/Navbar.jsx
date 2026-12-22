import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight, BookOpen, Briefcase, ChevronDown, Info, LayoutGrid,
  Mail, Menu, MonitorSmartphone, Newspaper, Users, X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { usePrefersReducedMotion } from "../motion/primitives";

const ICONS = {
  pos: MonitorSmartphone,
  lms: BookOpen,
  all: LayoutGrid,
  about: Info,
  team: Users,
  careers: Briefcase,
  news: Newspaper,
  contact: Mail,
};

const LINKS = [
  { to: "/products/pos", label: "Penny Perks POS", icon: "pos" },
  { to: "/products/lms", label: "Penny Perks LMS", icon: "lms" },
  { to: "/services", label: "Services", icon: "all" },
  { to: "/customers", label: "Customers", icon: "team" },
  { to: "/about", label: "About", icon: "about" },
  { to: "/team", label: "Team", icon: "team" },
  { to: "/technology", label: "Technology", icon: "pos" },
  { to: "/careers", label: "Careers", icon: "careers" },
  { to: "/news", label: "Newsroom", icon: "news" },
  { to: "/contact", label: "Contact", icon: "contact" },
];

const DESKTOP_NAV = [
  {
    label: "Products",
    to: "/products",
    children: [
      { to: "/products/pos", label: "Penny Perks POS", desc: "Fast, offline-first billing — live in 5 outlets", icon: "pos" },
      { to: "/products/lms", label: "Penny Perks LMS", desc: "Library system for campuses — coming 2027", icon: "lms" },
      { to: "/products", label: "All products", desc: "Including what's next", icon: "all" },
    ],
  },
  { label: "Services", to: "/services" },
  { label: "Customers", to: "/customers" },
  {
    label: "Company",
    to: "/about",
    children: [
      { to: "/about", label: "About", desc: "Our story, mission and values", icon: "about" },
      { to: "/team", label: "Team", desc: "The engineers behind the products", icon: "team" },
      { to: "/news", label: "Newsroom", desc: "Company announcements", icon: "news" },
    ],
  },
  { label: "Careers", to: "/careers" },
];

const menuList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
};
const menuItem = {
  hidden: { y: 18, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function LogoMark() {
  return (
    <picture className="inline-flex shrink-0 items-center" aria-hidden="true">
      <source srcSet="/images/logo-pp.webp" type="image/webp" />
      <img
        src="/images/logo-pp.png"
        alt=""
        width={41}
        height={38}
        decoding="async"
        style={{ height: 38, width: "auto", display: "block", filter: "drop-shadow(0 0 10px rgba(212, 212, 212, 0.35))" }}
      />
    </picture>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [compact, setCompact] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const reduced = usePrefersReducedMotion();
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => { setOpen(false); setOpenMenu(null); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  /* Mobile drawer: Escape closes, focus moves in on open and returns to the
     trigger on close, and Tab stays inside the dialog while it is open. */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const focusTimer = setTimeout(() => closeButtonRef.current?.focus(), 80);
    return () => {
      document.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
      const active = document.activeElement;
      if (active === document.body || drawerRef.current?.contains(active)) {
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
  }, [open]);

  const onDrawerKeyDown = (e) => {
    if (e.key !== "Tab") return;
    const root = drawerRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll('a[href], button:not([disabled])');
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const compactRef = useRef(false);
  useEffect(() => {
    // Only flip state when crossing the threshold — no re-render per scroll tick.
    const onScroll = () => {
      const next = window.scrollY > 48;
      if (next !== compactRef.current) {
        compactRef.current = next;
        setCompact(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onNavKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpenMenu(null);
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  };

  const isItemActive = (item) => {
    const p = location.pathname;
    if (item.children) return item.children.some((c) => p === c.to || p.startsWith(`${c.to}/`));
    return p === item.to || p.startsWith(`${item.to}/`);
  };

  const dashboardLink =
    user?.role === "admin" ? "/admin/dashboard" : user?.role === "client" ? "/client/dashboard" : null;

  const linkCls =
    "relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold whitespace-nowrap text-[#A3A3A3] transition-colors duration-200 hover:text-[#F5F5F2]";

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          style={{
            background: compact
              ? "linear-gradient(180deg, rgba(5, 5, 5, 0.96), rgba(8, 8, 8, 0.92))"
              : "linear-gradient(180deg, rgba(5, 5, 5, 0.86), rgba(5, 5, 5, 0.6))",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderBottom: compact ? "1px solid #303030" : "1px solid rgba(48, 48, 48, 0.55)",
            boxShadow: compact ? "0 12px 32px rgba(5, 5, 5,0.45)" : "none",
            transition: "background-color 0.35s cubic-bezier(0.22,1,0.36,1), border-color 0.35s ease, box-shadow 0.35s ease",
          }}
        >
          <div
            className="mx-auto flex max-w-7xl items-center gap-2 px-4 sm:px-5"
            style={{ height: compact ? 58 : 74, transition: "height 0.35s cubic-bezier(0.22,1,0.36,1)" }}
          >
            {/* Mobile menu toggle */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors duration-200 hover:bg-[rgba(212, 212, 212,0.12)] lg:hidden"
              style={{ borderColor: "#303030", color: "#F5F5F2", background: "transparent" }}
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
              {open ? "Close" : "Menu"}
            </button>

            {/* Brand */}
            <Link to="/" className="brand-logo-link flex shrink-0 items-center gap-2.5" aria-label="Penny Perks home">
              <span className="logo-sheen-wrap"><LogoMark /></span>
              <span className="inline font-display font-bold tracking-tight whitespace-nowrap leading-none" style={{ fontSize: "clamp(1rem, 2vw, 1.3rem)", color: "#F5F5F2" }}>
                Penny<span style={{ color: "#D4D4D4" }}> Perks</span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Primary desktop" onKeyDown={onNavKeyDown}>
              {DESKTOP_NAV.map((item) => {
                const active = isItemActive(item);
                const menuOpen = openMenu === item.label;
                const submenuId = item.children ? `nav-submenu-${item.label.toLowerCase()}` : undefined;
                return (
                  <div
                    key={item.label}
                    className="group relative"
                    onMouseEnter={() => item.children && setOpenMenu(item.label)}
                    onMouseLeave={() => item.children && setOpenMenu((cur) => (cur === item.label ? null : cur))}
                    onFocus={() => item.children && setOpenMenu(item.label)}
                    onBlur={(e) => {
                      if (item.children && !e.currentTarget.contains(e.relatedTarget)) {
                        setOpenMenu((cur) => (cur === item.label ? null : cur));
                      }
                    }}
                  >
                    <NavLink
                      to={item.to}
                      aria-haspopup={item.children ? "true" : undefined}
                      aria-expanded={item.children ? menuOpen : undefined}
                      aria-controls={submenuId}
                      className={`${linkCls} ${active ? "text-[#F5F5F2]" : ""}`}
                    >
                      {item.label}
                      {item.children && (
                        <ChevronDown
                          size={14}
                          aria-hidden
                          className={`transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full transition-all duration-300 group-hover:w-5"
                        style={{ width: active ? 20 : undefined, background: "linear-gradient(90deg,#737373,#F5F5F2)" }}
                      />
                    </NavLink>
                    {item.children && (
                      <div
                        id={submenuId}
                        className={`absolute left-1/2 top-full z-50 w-72 origin-top -translate-x-1/2 scale-[0.98] pt-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          menuOpen
                            ? "visible translate-y-0 scale-100 opacity-100"
                            : "invisible translate-y-1 opacity-0"
                        }`}
                      >
                        <div className="rounded-2xl border p-2 shadow-2xl" style={{ background: "linear-gradient(180deg,#FFFFFF,#F5F5F2)", borderColor: "#D4D4D4" }}>
                          {item.children.map((c) => {
                            const Icon = ICONS[c.icon] || LayoutGrid;
                            return (
                              <Link
                                key={c.to}
                                to={c.to}
                                className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F5F5F2]"
                                aria-current={location.pathname === c.to ? "page" : undefined}
                              >
                                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: "rgba(5, 5, 5, 0.07)", color: "#171717" }} aria-hidden="true">
                                  <Icon size={17} />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-[#050505]">{c.label}</span>
                                  {c.desc && <span className="mt-0.5 block text-xs leading-snug" style={{ color: "#525252" }}>{c.desc}</span>}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="ml-auto flex items-center gap-2 lg:ml-0">
              {dashboardLink && (
                <Link to={dashboardLink} className="hidden btn-ghost btn-pill sm:inline-flex" style={{ padding: "0.5rem 1rem" }}>
                  Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] overflow-y-auto lg:hidden"
            style={{ background: "linear-gradient(165deg, #050505 0%, #080808 55%, #303030 100%)" }}
            initial={{ opacity: 0, y: reduced ? 0 : -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -10 }}
            transition={{ duration: reduced ? 0.12 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onDrawerKeyDown}
          >
            <div className="mx-auto max-w-6xl px-5 pb-16 pt-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <LogoMark />
                  <span className="font-display text-lg font-bold" style={{ color: "#F5F5F2" }}>
                    Penny<span style={{ color: "#D4D4D4" }}> Perks</span>
                  </span>
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-transform duration-200 active:scale-95"
                  style={{ background: "linear-gradient(110deg,#FFFFFF,#D4D4D4)", color: "#050505" }}
                >
                  <X size={17} aria-hidden /> Close
                </button>
              </div>

              <motion.nav
                className="mt-10 grid gap-1 pb-4 sm:grid-cols-2"
                aria-label="Primary"
                variants={reduced ? undefined : menuList}
                initial="hidden"
                animate="show"
              >
                {LINKS.map((l) => {
                  const Icon = ICONS[l.icon] || LayoutGrid;
                  return (
                    <motion.div key={l.to} variants={reduced ? undefined : menuItem}>
                      <NavLink to={l.to} className="group flex items-center gap-3.5 rounded-2xl px-3 py-3 transition-colors hover:bg-white/5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: "rgba(212, 212, 212,0.12)", color: "#D4D4D4" }} aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <span className="type-subhead transition-transform duration-300 group-hover:translate-x-1" style={{ color: "#F5F5F2" }}>{l.label}</span>
                        <ArrowRight size={16} aria-hidden className="ml-auto opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" style={{ color: "#D4D4D4" }} />
                      </NavLink>
                    </motion.div>
                  );
                })}
              </motion.nav>

              <div className="mt-6 px-3 pt-6" style={{ borderTop: "1px solid #303030" }}>
                <p className="eyebrow">Portals</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                  <Link to="/client/login" className="link-sweep" style={{ color: "#F5F5F2" }}>Client login</Link>
                  <Link to="/admin/login" className="link-sweep" style={{ color: "#F5F5F2" }}>Admin login</Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
