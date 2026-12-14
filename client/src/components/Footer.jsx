import { Link } from "react-router-dom";
import { Mail, ArrowUp } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { usePrefersReducedMotion } from "../motion/primitives";
import LinkedinIcon from "./linkedin";
import { COMPANY } from "../lib/content";

const COLUMNS = [
  {
    title: "Products",
    links: [
      { to: "/products/pos", label: "Penny Perks POS" },
      { to: "/products/lms", label: "Penny Perks LMS" },
      { to: "/products", label: "All products" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { to: "/solutions/restaurants", label: "Restaurants" },
      { to: "/solutions/education", label: "Education" },
      { to: "/services", label: "Services" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/team", label: "Team" },
      { to: "/careers", label: "Careers" },
      { to: "/customers", label: "Customers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { to: "/technology", label: "Technology and AI" },
      { to: "/news", label: "Newsroom" },
      { to: "/blog", label: "Blog" },
      { to: "/trust", label: "Trust and security" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy", label: "Privacy policy" },
      { to: "/terms", label: "Terms of service" },
      { to: "/refunds", label: "Refund policy" },
    ],
  },
];

export default function Footer() {
  const reduced = usePrefersReducedMotion();
  const wordRef = useRef(null);
  const wordInView = useInView(wordRef, { once: true, amount: 0.4 });
  const toTop = () => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  return (
    <footer className="mt-24" style={{ borderTop: "1px solid #2A3547", background: "#0D1420" }}>
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-6">
          <div className="md:col-span-1">
            <p className="font-display text-xl font-black">
              Penny<span style={{ color: "#67D5E8" }}> Perks</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "#8996A8" }}>
              Simple, affordable software for Indian restaurants and campuses.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={`mailto:${COMPANY.emails.general}`}
                aria-label="Email Penny Perks"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                style={{ border: "1px solid #333" }}
              >
                <Mail size={17} />
              </a>
              {/* LinkedIn URL to be added once the company page URL is confirmed */}
              <span
                aria-label="LinkedIn page coming soon"
                title="LinkedIn page — URL to be confirmed"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full opacity-50"
                style={{ border: "1px solid #333" }}
              >
                <LinkedinIcon size={17} />
              </span>
            </div>
            <p className="mt-4 text-sm">
              <a href={`mailto:${COMPANY.emails.general}`} className="hover:text-[#A99AFB]">
                {COMPANY.emails.general}
              </a>
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="eyebrow" style={{ fontSize: "0.65rem" }}>{col.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-[#A99AFB]" style={{ color: "#C9C6BF" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center" style={{ borderTop: "1px solid #2A3547", paddingTop: 28 }}>
          <div>
            <p className="font-serif italic text-xl" style={{ color: "#A99AFB" }}>Running a restaurant or a campus?</p>
            <p className="font-display text-2xl font-black mt-1">Let&apos;s talk.</p>
          </div>
          <Link to="/contact" className="btn-primary">
            Start a conversation <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="overflow-hidden mt-10" ref={wordRef}>
          <motion.p
            className="font-display font-black leading-none select-none"
            style={{ fontSize: "clamp(3rem, 11vw, 9rem)", letterSpacing: "-0.03em", color: "#2E3D57" }}
            initial={reduced ? { y: 0, opacity: 1 } : { y: "55%", opacity: 0.4 }}
            animate={wordInView || reduced ? { y: 0, opacity: 1 } : { y: "55%", opacity: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            Penny Perks
          </motion.p>
        </div>
        <div className="mt-4 flex justify-end">
          <motion.button
            type="button"
            onClick={toTop}
            whileHover={reduced ? undefined : { y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="btn-ghost"
            style={{ padding: "0.55rem 1rem" }}
            aria-label="Back to top"
          >
            <ArrowUp size={15} aria-hidden /> Back to top
          </motion.button>
        </div>

        <div
          className="mt-6 flex flex-col gap-2 border-t pt-6 text-xs md:flex-row md:items-center md:justify-between"
          style={{ borderColor: "#2A3547", color: "#8996A8" }}
        >
          <p>
            © {new Date().getFullYear()} Penny Perks. Udyam-registered MSME ({COMPANY.udyam}) · StartupTN{" "}
            {COMPANY.startupTn} · Made in Tamil Nadu, India.
          </p>
          <p>
            Supported by startup programs from MongoDB, Auth0, Notion and Zoho for MSME.
          </p>
        </div>
      </div>
    </footer>
  );
}
