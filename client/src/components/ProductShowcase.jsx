import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OutlinedWord } from "./Kinetic";
import { Reveal } from "./ui";
import { usePrefersReducedMotion } from "../motion/primitives";

gsap.registerPlugin(ScrollTrigger);

/**
 * Product showcase stage: oversized outlined word behind the visual,
 * the product visual reveals first through a clip mask, and optional
 * foreground panels move at a different scroll speed (desktop only).
 * Visual children remain fully visible if JS/reduced-motion disables GSAP.
 */
export function ShowcaseStage({
  word,
  children,
  secondary,
  tone = "dark",
  reverse = false,
  className = "",
  wordClassName = "",
  floatClassName = "",
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);

  useEffect(() => {
    if (reduced || !ref.current) return undefined;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const stage = ref.current;
      if (!stage) return undefined;
      const ctx = gsap.context(() => {
        const layers = gsap.utils.toArray("[data-showcase-layer]", stage);
        layers.forEach((el) => {
          const speed = parseFloat(el.dataset.showcaseLayer) || 1;
          gsap.fromTo(
            el,
            { y: 22 * speed },
            {
              y: -22 * speed,
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );
        });
      }, stage);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [reduced]);

  return (
    <div ref={ref} className={`showcase-stage relative ${className}`} data-reverse={reverse ? "true" : "false"}>
      {word && (
        <OutlinedWord
          tone={tone}
          delay={0.12}
          drift={false}
          className={`showcase-word ${wordClassName}`}
        >
          {word}
        </OutlinedWord>
      )}
      <Reveal clip className="showcase-visual-wrap relative z-[2]">
        <div data-showcase-layer="0.5">{children}</div>
      </Reveal>
      {secondary && (
        <div className={`showcase-float pointer-events-none absolute z-[3] ${floatClassName}`}>
          <Reveal delay={0.38}>
            <div data-showcase-layer="1.45" aria-hidden="true">
              {secondary}
            </div>
          </Reveal>
        </div>
      )}
    </div>
  );
}

export default ShowcaseStage;
