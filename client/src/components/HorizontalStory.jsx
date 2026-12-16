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
      className={`hs-section relative overflow-hidden ${tone === "light" ? "hs-light" : ""} ${className}`}
      aria-label={typeof title === "string" ? title : undefined}
    >
      <div ref={viewportRef} className="hs-pin">
        <div className="mx-auto w-full max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-3xl">
              {serifLead && (
                <p className={`font-serif italic text-xl md:text-2xl ${tone === "light" ? "serif-light" : "serif-dark"}`}>
                  {serifLead}
                </p>
              )}
              <h2
                className="font-display font-black tracking-tight mt-1"
                style={{
                  fontSize: "clamp(1.9rem, 4vw, 3.2rem)",
                  lineHeight: 1.05,
                  color: tone === "light" ? "#080808" : "#F6F3EC",
                }}
              >
                <WordReveal text={title} />
              </h2>
              {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
            </div>
            <p className="hs-hint font-mono text-[0.68rem] tracking-[0.18em]" style={{ color: tone === "light" ? "#8C6D3F" : "#D6B77D" }} aria-hidden="true">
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
                  style={{
                    "--hs-i": i,
                    ...(tone === "light" ? { background: "#FFFFFF", borderColor: "#DED8CC", color: "#080808", boxShadow: "0 10px 30px rgba(8,8,8,0.06)" } : {}),
                  }}
                >
                  {item.media && (
                    <div className="hs-media mb-6 overflow-hidden rounded-2xl" style={{ border: tone === "light" ? "1px solid #DED8CC" : "1px solid #303030" }}>
                      {item.media}
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-sm" style={{ color: tone === "light" ? "#8C6D3F" : "#C5A46D" }}>
                      {item.no || String(i + 1).padStart(2, "0")}
                    </span>
                    {item.metric && (
                      <span
                        className="rounded-full px-2.5 py-1 font-mono text-[0.62rem] font-bold tracking-wider"
                        style={{
                          background: tone === "light" ? "rgba(197, 164, 109, 0.16)" : "rgba(197, 164, 109, 0.14)",
                          color: tone === "light" ? "#5E4A24" : "#E0C994",
                          border: tone === "light" ? "1px solid rgba(140, 109, 63, 0.35)" : "1px solid rgba(197, 164, 109, 0.32)",
                        }}
                      >
                        {item.metric}
                      </span>
                    )}
                  </div>
                  {item.kicker && (
                    <p className="eyebrow mt-6" style={{ fontSize: "0.66rem", color: tone === "light" ? "#8C6D3F" : "#D6B77D" }}>
                      {item.kicker}
                    </p>
                  )}
                  <h3
                    className="font-display text-2xl font-black tracking-tight mt-2 md:text-[1.75rem]"
                    style={{ lineHeight: 1.12, color: tone === "light" ? "#080808" : "#F6F3EC" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed" style={{ color: tone === "light" ? "#625D53" : "#A6A29A" }}>
                    {item.text}
                  </p>
                  {item.quote && (
                    <p className="mt-4 font-serif italic text-lg" style={{ color: tone === "light" ? "#8C6D3F" : "#D6B77D" }}>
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
              style={{ background: tone === "light" ? "#E4DED2" : "#303030" }}
              aria-hidden="true"
            >
              <div
                ref={barRef}
                className="h-full w-full origin-left"
                style={{ background: "linear-gradient(90deg,#D6B77D,#C5A46D)", transform: "scaleX(0)" }}
              />
            </div>
            <span className="font-mono text-[0.66rem]" style={{ color: tone === "light" ? "#625D53" : "#A6A29A" }} aria-hidden="true">
              {String(items.length).padStart(2, "0")} MOMENTS
            </span>
          </div>
          {footerNote && (
            <p className="mt-4 text-xs" style={{ color: tone === "light" ? "#625D53" : "#A6A29A" }}>
              {footerNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
