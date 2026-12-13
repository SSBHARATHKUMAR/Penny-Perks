import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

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

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const dashboardLink =
    user?.role === "admin" ? "/admin/dashboard" : user?.role === "client" ? "/client/dashboard" : null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
        <div
          className="mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2"
          style={{
            background: "rgba(14,14,14,0.72)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
            style={{ background: "#FF6A1A", color: "#14100c" }}
          >
            <Menu size={16} aria-hidden /> MENU
          </button>

          <Link to="/" className="font-display text-lg md:text-xl font-black tracking-tight" aria-label="Penny Perks home">
            Penny<span style={{ color: "#FF6A1A" }}> Perks</span>
          </Link>

          <div className="flex items-center gap-2">
            {dashboardLink && (
              <Link to={dashboardLink} className="hidden sm:inline-flex btn-ghost" style={{ padding: "0.5rem 1rem" }}>
                Dashboard
              </Link>
            )}
            <Link to="/contact" className="btn-primary" style={{ padding: "0.55rem 1.1rem" }}>
              BOOK A DEMO <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          style={{ background: "rgba(10,10,10,0.97)" }}
        >
          <div className="mx-auto max-w-6xl px-5 py-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-black">
                Penny<span style={{ color: "#FF6A1A" }}> Perks</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                style={{ background: "#FF6A1A", color: "#14100c" }}
              >
                <X size={16} aria-hidden /> CLOSE
              </button>
            </div>

            <nav className="mt-10 grid gap-1 pb-16 sm:grid-cols-2 lg:grid-cols-3" aria-label="Primary">
              {LINKS.map((l, i) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className="group flex items-baseline gap-3 rounded-2xl px-4 py-3"
                  style={{ border: "1px solid transparent" }}
                >
                  <span className="font-mono text-xs" style={{ color: "#FF6A1A" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl md:text-3xl font-bold group-hover:text-[#FF8A4A]">{l.label}</span>
                </NavLink>
              ))}
              <div className="px-4 py-3 text-sm" style={{ color: "#A3A09A" }}>
                <p>Portals</p>
                <div className="mt-2 flex flex-wrap gap-3 font-semibold">
                  <Link to="/client/login" className="hover:text-[#FF8A4A]">Client login</Link>
                  <Link to="/admin/login" className="hover:text-[#FF8A4A]">Admin login</Link>
                  <Link to="/trust" className="hover:text-[#FF8A4A]">Trust &amp; security</Link>
                </div>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
