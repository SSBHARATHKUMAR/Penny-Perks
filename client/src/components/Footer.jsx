import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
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
  return (
    <footer className="mt-24" style={{ borderTop: "1px solid #262626", background: "#0B0B0B" }}>
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-6">
          <div className="md:col-span-1">
            <p className="font-display text-xl font-black">
              Penny<span style={{ color: "#FF6A1A" }}> Perks</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "#A3A09A" }}>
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
              <a href={`mailto:${COMPANY.emails.general}`} className="hover:text-[#FF8A4A]">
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
                    <Link to={l.to} className="hover:text-[#FF8A4A]" style={{ color: "#C9C6BF" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p
          className="font-display font-black leading-none mt-16 select-none"
          style={{ fontSize: "clamp(3rem, 11vw, 9rem)", color: "#1C1C1C", letterSpacing: "-0.03em" }}
          aria-hidden="true"
        >
          Penny Perks
        </p>

        <div
          className="mt-6 flex flex-col gap-2 border-t pt-6 text-xs md:flex-row md:items-center md:justify-between"
          style={{ borderColor: "#262626", color: "#A3A09A" }}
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
