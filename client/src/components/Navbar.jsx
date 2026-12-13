import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { usePrefersReducedMotion } from "../motion/primitives";

const LINKS = [
  { to: "/products/pos", label: "Penny Perks POS" },
  { to: "/products/lms", label: "Penny Perks LMS" },
  { to: "/solutions/restaurants", label: "Restaurants" },
  { to: "/solutions/education", label: "Education" },
  { to: "/services", label: "Services" },
  { to: "/customers", label: "Customers" },
  { to: "/about", label: "About" },
  { to: "/team", label: "Team" },
  { to: "/technology", label: "Technology" },
  { to: "/careers", label: "Careers" },
  { to: "/news", label: "Newsroom" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const DESKTOP_NAV = [
  {
    label: "Products",
    to: "/products",
    children: [
      { to: "/products/pos", label: "Penny Perks POS", desc: "Fast, offline-first billing — live in 5 outlets" },
      { to: "/products/lms", label: "Penny Perks LMS", desc: "Library system for campuses — coming 2027" },
      { to: "/products", label: "All products", desc: "Including what's next" },
    ],
  },
  {
    label: "Solutions",
    to: "/solutions/restaurants",
    children: [
      { to: "/solutions/restaurants", label: "Restaurants", desc: "Counter to kitchen to delivery apps" },
      { to: "/solutions/education", label: "Education", desc: "Campus software, starting with libraries" },
    ],
  },
  { label: "Services", to: "/services" },
  { label: "Customers", to: "/customers" },
  {
    label: "Company",
    to: "/about",
    children: [
      { to: "/about", label: "About", desc: "Our story, mission and values" },
      { to: "/team", label: "Team", desc: "The engineers behind the products" },
      { to: "/careers", label: "Careers", desc: "Internships and open roles" },
      { to: "/news", label: "Newsroom", desc: "Company announcements" },
      { to: "/blog", label: "Blog", desc: "Notes from the team" },
      { to: "/trust", label: "Trust & security", desc: "How we protect your data" },
    ],
  },
];

const menuList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
};
const menuItem = {
  hidden: { y: 26, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const reduced = usePrefersReducedMotion();

  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dashboardLink =
    user?.role === "admin" ? "/admin/dashboard" : user?.role === "client" ? "/client/dashboard" : null;

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        className="fixed inset-x-0 top-0 z-50 px-2 sm:px-3 md:px-6"
        style={{ paddingTop: compact ? 8 : 14, transition: "padding 0.35s cubic-bezier(0.22,1,0.36,1)" }}
      >
        <div
          className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full px-2 sm:px-3"
          style={{
            background: compact ? "rgba(14,14,14,0.88)" : "rgba(14,14,14,0.66)",
            border: "1px solid rgba(255,255,255,0.09)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            paddingTop: compact ? 6 : 10,
            paddingBottom: compact ? 6 : 10,
            transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
            boxShadow: compact ? "0 12px 40px rgba(0,0,0,0.45)" : "none",
          }}
        >
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex shrink-0 items-center gap-2 rounded-full font-semibold whitespace-nowrap lg:hidden"
              style={{ background: "#FF7138", color: "#FFFFFF", height: 40, paddingLeft: "clamp(0.55rem, 2.6vw, 1rem)", paddingRight: "clamp(0.55rem, 2.6vw, 1rem)", fontSize: "clamp(0.7rem, 3vw, 0.875rem)" }}
            >
              <span aria-hidden="true" className="relative block" style={{ width: 18, height: 12 }}>
                <span style={{
                  position: "absolute", left: 0, top: open ? 5 : 1, width: 18, height: 2, background: "#14100c", borderRadius: 2,
                  transform: open ? "rotate(45deg)" : "none", transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
                }} />
                <span style={{
                  position: "absolute", left: 0, top: open ? 5 : 9, width: 18, height: 2, background: "#14100c", borderRadius: 2,
                  transform: open ? "rotate(-45deg)" : "none", transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
                }} />
              </span>
              {open ? "CLOSE" : "MENU"}
            </button>

          <Link to="/" className="font-display font-black tracking-tight whitespace-nowrap leading-none shrink-0" style={{ fontSize: "clamp(0.8rem, 4.2vw, 1.35rem)" }} aria-label="Penny Perks home">
            Penny<span style={{ color: "#FF7138" }}> Perks</span>
          </Link>

          {/* Desktop inline navigation with dropdowns (mobile uses the MENU overlay) */}
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Primary desktop">
            {DESKTOP_NAV.map((item) => (
              <div key={item.label} className="group relative">
                <NavLink
                  to={item.to}
                  aria-haspopup={item.children ? "true" : undefined}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:text-white ${isActive ? "bg-white/10 text-white" : ""}`
                  }
                  style={{ color: "#C9C6BF" }}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown size={14} aria-hidden className="transition-transform duration-300 group-hover:rotate-180" />
                  )}
                </NavLink>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="rounded-2xl border border-white/10 p-2 shadow-2xl" style={{ background: "rgba(23,25,30,0.97)", backdropFilter: "blur(16px)" }}>
                      {item.children.map((c) => (
                        <Link key={c.to} to={c.to} className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5">
                          <span className="block text-sm font-semibold text-white">{c.label}</span>
                          {c.desc && <span className="mt-0.5 block text-xs" style={{ color: "#777982" }}>{c.desc}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {dashboardLink && (
              <Link to={dashboardLink} className="hidden sm:inline-flex btn-ghost btn-pill" style={{ padding: "0.5rem 1rem" }}>
                Dashboard
              </Link>
            )}
            <Link to="/contact" className="btn-primary btn-pill shrink-0 whitespace-nowrap" style={{ padding: "0.55rem clamp(0.55rem, 2.6vw, 1.1rem)", fontSize: "clamp(0.68rem, 3vw, 1rem)" }}>
              BOOK A DEMO <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[60] overflow-y-auto"
            style={{ background: "rgba(10,10,10,0.97)", backdropFilter: "blur(10px)" }}
            initial={{ opacity: 0, clipPath: "circle(0% at 8% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(140% at 8% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 8% 4%)" }}
            transition={{ duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto max-w-6xl px-5 py-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-black">
                  Penny<span style={{ color: "#FF7138" }}> Perks</span>
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold"
                  style={{ background: "#FF7138", color: "#14100c" }}
                >
                  CLOSE
                </button>
              </div>

              <motion.nav
                className="mt-10 grid gap-1 pb-16 sm:grid-cols-2 lg:grid-cols-3"
                aria-label="Primary"
                variants={reduced ? undefined : menuList}
                initial="hidden"
                animate="show"
              >
                {LINKS.map((l, i) => (
                  <motion.div key={l.to} variants={reduced ? undefined : menuItem}>
                    <NavLink to={l.to} className="group flex items-baseline gap-3 rounded-2xl px-4 py-3">
                      <span className="font-mono text-xs transition-all duration-300 group-hover:translate-x-1" style={{ color: "#FF7138" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl md:text-3xl font-bold transition-all duration-300 group-hover:text-[#FFB18A] group-hover:translate-x-1">
                        {l.label}
                      </span>
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div variants={reduced ? undefined : menuItem} className="px-4 py-3 text-sm" style={{ color: "#A3A09A" }}>
                  <p>Portals</p>
                  <div className="mt-2 flex flex-wrap gap-3 font-semibold">
                    <Link to="/client/login" className="link-sweep hover:text-[#FFB18A]">Client login</Link>
                    <Link to="/admin/login" className="link-sweep hover:text-[#FFB18A]">Admin login</Link>
                    <Link to="/trust" className="link-sweep hover:text-[#FFB18A]">Trust &amp; security</Link>
                  </div>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
