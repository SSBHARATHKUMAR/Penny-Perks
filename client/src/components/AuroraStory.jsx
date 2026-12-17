import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PhotoFigure } from "./ui";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

/**
 * Experience D — image transformation.
 * A photograph opens from a small, centred mask to the full editorial
 * frame as the visitor scrolls (clip-path scrub + gentle scale settle).
 * The frame keeps a fixed aspect ratio, so expanding never shifts
 * layout. Reduced-motion users get the finished frame, untouched.
 */
export function ExpandingPhoto({
  src,
  alt,
  caption,
  badge,
  webpSrc,
  srcSet,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px",
  imgClassName = "aspect-[16/9] md:aspect-[21/9]",
  objectPosition,
  className = "",
}) {
  const frameRef = useRef(null);
  const imgWrapRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || reduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(16% 24% 16% 24% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 22px)",
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top 88%", end: "center 42%", scrub: 0.8 },
        }
      );
      if (imgWrapRef.current) {
        gsap.fromTo(
          imgWrapRef.current,
          { scale: 1.18 },
          {
            scale: 1.04,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 0.9 },
          }
        );
      }
    }, frame);
    return () => ctx.revert();
  }, [reduced]);

  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="block h-full w-full object-cover"
      style={objectPosition ? { objectPosition } : undefined}
    />
  );

  return (
    <figure className={`expand-photo ${className}`}>
      <div
        ref={frameRef}
        className={`expand-photo-frame relative overflow-hidden rounded-[22px] ${imgClassName}`}
        style={{ border: "1px solid #293449", background: "#080B12", willChange: "clip-path" }}
      >
        <div ref={imgWrapRef} className="expand-photo-img absolute inset-0" style={{ willChange: "transform" }}>
          {webpSrc ? (
            <picture style={{ display: "block", height: "100%" }}>
              <source srcSet={webpSrc} type="image/webp" />
              {img}
            </picture>
          ) : (
            img
          )}
        </div>
        <span className="photo-sheen" aria-hidden="true" />
        {badge && (
          <span
            className="photo-badge is-visible absolute left-4 top-4 rounded-full px-3 py-1 text-[0.62rem] font-bold tracking-widest"
            style={{
              background: "rgba(8, 11, 18,0.78)",
              color: "#60A5FA",
              border: "1px solid rgba(96, 165, 250,0.55)",
              backdropFilter: "blur(6px)",
            }}
          >
            {badge}
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed" style={{ color: "#94A3B8" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Layered photographic composition — a large background photograph and
 * a smaller foreground photograph overlapping it on large screens
 * (stacked, untouched on mobile). Each layer keeps its own PhotoFigure
 * mask direction and motion pattern, so the pair moves in depth.
 */
export function LayeredPhotos({ back, front, className = "" }) {
  return (
    <div className={`layered-photos relative ${className}`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-7">
          <PhotoFigure {...back} />
        </div>
        <div className="relative z-10 lg:col-span-5 lg:-ml-28 lg:mt-24">
          <PhotoFigure {...front} />
        </div>
      </div>
    </div>
  );
}

/** Convenience: standard responsive srcSet for the photos/ library (800w + 1600w). */
export function photoSrcSet(base) {
  return `${base}-800.jpg 800w, ${base}.jpg 1600w`;
}
export function photoWebp(base) {
  return `${base}.webp`;
}
