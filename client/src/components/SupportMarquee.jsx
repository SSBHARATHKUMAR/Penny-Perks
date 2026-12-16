import { Reveal } from "./ui";

/**
 * Startup-program support strip: official brand logos in a seamless,
 * CSS-only marquee (right → left, hover to pause). The track is two
 * identical halves translated -50%; each half repeats the sequence twice
 * so the strip is wider than any viewport and never shows a gap.
 * Reduced-motion users get a static, wrapped layout (see index.css).
 */
const LOGOS = [
  { src: "/logos/mongodb.svg", alt: "MongoDB", width: 222, height: 60 },
  { src: "/logos/auth0.svg", alt: "Auth0", width: 233, height: 69 },
  { src: "/logos/notion.svg", alt: "Notion", width: 48, height: 48 },
  { src: "/logos/zoho.png", alt: "Zoho for MSME", width: 512, height: 177 },
];

function LogoGroup({ hidden = false }) {
  return (
    <div className="support-group" aria-hidden={hidden || undefined}>
      {[0, 1].map((seq) =>
        LOGOS.map((logo) => (
          <span className="support-logo" data-seq={seq} key={`${seq}-${logo.alt}`}>
            <img
              src={logo.src}
              alt={hidden || seq === 1 ? "" : logo.alt}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              decoding="async"
            />
          </span>
        ))
      )}
    </div>
  );
}

export default function SupportMarquee() {
  return (
    <section aria-label="Supported by startup programs from MongoDB, Auth0, Notion and Zoho for MSME" style={{ background: "#F7F0E8" }}>
      <div className="mx-auto max-w-7xl px-5 py-12 md:py-16" style={{ borderTop: "1px solid #E3CDBD" }}>
        <Reveal>
          <p className="text-center font-display text-lg font-bold tracking-tight md:text-xl" style={{ color: "#35152F" }}>
            Supported by startup programs from
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="support-marquee mt-9">
            <div className="support-track">
              <LogoGroup />
              <LogoGroup hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
