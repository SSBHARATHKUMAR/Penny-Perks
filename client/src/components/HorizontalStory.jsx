import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WordReveal } from "./Kinetic";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

/**
 * Vertical-scroll-driven horizontal storytelling strip.
 * - Desktop (>= 900px, motion allowed): GSAP ScrollTrigger pins the section
 *   for a short, capped distance while the track translates horizontally.
 * - Tablet/mobile/reduced-motion/no-JS: the same DOM falls back to a
 *   native horizontal scroll-snap strip — no pinning, no scroll trapping.
 * Content is never hidden; only the track's transform is animated.
 */
export default function HorizontalStory({
  eyebrow,
  serifLead,
  title,
  items = [],
  className = "",
  asList = false,
  footerNote,
  tone = "dark",
}) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  /* Mark the section visible once (drives card stagger + nested image/ticket
     animations); same manual rect fallback for environments without IO. */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    if (reduced || typeof IntersectionObserver === "undefined") {
      section.classList.add("is-visible");
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          section.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced) return undefined;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return undefined;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      section.classList.add("hs-pinned");
      const ctx = gsap.context(() => {
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.min(1500, Math.max(420, distance() + window.innerHeight * 0.35))}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        return () => tween.kill();
      }, section);
      return () => {
        ctx.revert();
        section.classList.remove("hs-pinned");
        if (barRef.current) barRef.current.style.transform = "scaleX(0)";
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);
    const timer = setTimeout(refresh, 280);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      clearTimeout(timer);
      mm.revert();
      section.classList.remove("hs-pinned");
    };
  }, [reduced, items.length]);

  const onNativeScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0 && barRef.current) {
      barRef.current.style.transform = `scaleX(${Math.max(0, Math.min(1, el.scrollLeft / max))})`;
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`hs-section relative overflow-hidden ${tone === "light" ? "hs-light tone-light" : ""} ${className}`}
      aria-label={typeof title === "string" ? title : undefined}
    >
      <div ref={viewportRef} className="hs-pin">
        <div className="mx-auto w-full max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-3xl">
              {serifLead && (
                <p className="type-editorial" style={{ color: tone === "light" ? "#303030" : "#D4D4D4" }}>
                  {serifLead}
                </p>
              )}
              <h2
                className="type-section mt-1"
                style={{ color: tone === "light" ? "#050505" : undefined }}
              >
                <WordReveal text={title} />
              </h2>
              {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
            </div>
            <p className="hs-hint type-meta uppercase" style={{ color: tone === "light" ? "#525252" : "#D4D4D4" }} aria-hidden="true">
              SCROLL / SWIPE →
            </p>
          </div>

          <div className="hs-viewport mt-9" onScroll={onNativeScroll}>
            <div
              ref={trackRef}
              className="hs-track flex w-max gap-5"
              role={asList ? "list" : undefined}
              aria-label={asList ? (typeof title === "string" ? title : "Timeline") : undefined}
            >
              {items.map((item, i) => (
                <article
                  key={`${item.title}-${i}`}
                  role={asList ? "listitem" : undefined}
                  className={`hs-card card card-accent relative flex shrink-0 flex-col overflow-hidden ${item.media ? "hs-card-media" : ""}`}
                  style={{ "--hs-i": i }}
                >
                  {item.media && (
                    <div className="hs-media mb-6 overflow-hidden rounded-2xl" style={{ border: tone === "light" ? "1px solid #D4D4D4" : "1px solid #303030" }}>
                      {item.media}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <span className="type-numeric text-sm" style={{ color: tone === "light" ? "#303030" : "#D4D4D4", fontWeight: 600 }}>
                      {item.no || String(i + 1).padStart(2, "0")}
                    </span>
                    {item.metric && (
                      <span
                        className="photo-badge rounded-full px-2.5 py-1"
                        style={{
                          background: tone === "light" ? "rgba(5, 5, 5, 0.08)" : "rgba(212, 212, 212, 0.14)",
                          color: tone === "light" ? "#050505" : "#D4D4D4",
                          border: tone === "light" ? "1px solid rgba(5, 5, 5, 0.22)" : "1px solid rgba(212, 212, 212, 0.32)",
                        }}
                      >
                        {item.metric}
                      </span>
                    )}
                  </div>
                  {item.kicker && (
                    <p className="eyebrow mt-6" style={{ color: tone === "light" ? "#303030" : "#D4D4D4" }}>
                      {item.kicker}
                    </p>
                  )}
                  <h3
                    className="type-subhead mt-2"
                    style={{ color: tone === "light" ? "#050505" : "#F5F5F2" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: tone === "light" ? "#525252" : "#A3A3A3" }}>
                    {item.text}
                  </p>
                  {item.quote && (
                    <p className="type-editorial mt-4" style={{ color: tone === "light" ? "#303030" : "#D4D4D4" }}>
                      {item.quote}
                    </p>
                  )}
                  <span className="mt-auto block pt-7" aria-hidden="true">
                    <span className="hs-card-line block" />
                  </span>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div
              className="hs-progress h-1 flex-1 overflow-hidden rounded-full"
              style={{ background: tone === "light" ? "#D4D4D4" : "#303030" }}
              aria-hidden="true"
            >
              <div
                ref={barRef}
                className="h-full w-full origin-left"
                style={{ background: tone === "light" ? "linear-gradient(90deg,#050505,#737373)" : "linear-gradient(90deg,#D4D4D4,#F5F5F2)", transform: "scaleX(0)" }}
              />
            </div>
            <span className="type-meta uppercase" style={{ color: tone === "light" ? "#525252" : "#A3A3A3" }} aria-hidden="true">
              {String(items.length).padStart(2, "0")} MOMENTS
            </span>
          </div>
          {footerNote && (
            <p className="mt-4 text-xs" style={{ color: tone === "light" ? "#525252" : "#A3A3A3" }}>
              {footerNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
