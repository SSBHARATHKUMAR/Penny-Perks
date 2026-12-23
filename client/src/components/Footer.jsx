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
    <footer className="site-footer mt-24" style={{ borderTop: "1px solid #303030", background: "var(--grad-footer)", color: "#F5F5F2" }}>
      <div className="rule-gradient" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-1">
            <div className="footer-brand flex items-center gap-3">
              <span className="logo-sheen-wrap">
                <picture className="inline-flex shrink-0 items-center" aria-hidden="true">
                  <source srcSet="/images/logo-pp.webp" type="image/webp" />
                  <img src="/images/logo-pp.png" alt="" width={41} height={38} loading="lazy" decoding="async" style={{ height: 38, width: "auto", display: "block" }} />
                </picture>
              </span>
              <p className="font-display text-xl font-bold">
                Penny<span style={{ color: "#D4D4D4" }}> Perks</span>
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>
              Simple, affordable software for Indian restaurants and campuses.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={`mailto:${COMPANY.emails.general}`}
                aria-label="Email Penny Perks"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-[#FFFFFF]"
                style={{ border: "1px solid #303030" }}
              >
                <Mail size={17} />
              </a>
              <a
                href={COMPANY.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Penny Perks on LinkedIn"
                title="Penny Perks on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-[#FFFFFF]"
                style={{ border: "1px solid #303030" }}
              >
                <LinkedinIcon size={17} />
              </a>
            </div>
            <p className="mt-4 text-sm">
              <a href={`mailto:${COMPANY.emails.general}`} className="hover:text-[#FFFFFF]">
                {COMPANY.emails.general}
              </a>
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="type-meta uppercase" style={{ color: "#A3A3A3" }}>{col.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-[#FFFFFF]" style={{ color: "#D4D4D4" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center" style={{ borderTop: "1px solid #303030", paddingTop: 28 }}>
          <div>
            <p className="type-editorial" style={{ color: "#D4D4D4" }}>Running a restaurant or a campus?</p>
            <p className="type-subhead mt-1">Let&apos;s talk.</p>
          </div>
          <Link to="/contact" className="btn-primary">
            Start a conversation <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="overflow-hidden mt-10" ref={wordRef}>
          <motion.p
            className="footer-wordmark font-display font-bold leading-none select-none"
            style={{ fontSize: "clamp(2.4rem, 11vw, 9rem)", letterSpacing: "-0.04em" }}
            initial={reduced ? { y: 0 } : { y: "55%" }}
            animate={wordInView || reduced ? { y: 0 } : { y: "55%" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            {[...("Penny Perks")].map((ch, i) =>
              ch === " " ? (
                " "
              ) : (
                <span key={`${ch}-${i}`} className="fw-char" data-fw-char>
                  {ch}
                </span>
              )
            )}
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
          style={{ borderColor: "#303030", color: "#A3A3A3" }}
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
