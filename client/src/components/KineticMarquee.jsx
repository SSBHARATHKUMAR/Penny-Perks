/**
 * Large outline-text band whose speed and direction follow scroll velocity.
 * The track holds two identical halves; MotionSystem wraps the translation at
 * half width, so the loop is seamless in both directions. Purely decorative.
 */
const DEFAULT_LINE = "PENNY PERKS · SOFTWARE THAT KEEPS YOUR BUSINESS MOVING · ";

export default function KineticMarquee({ text = DEFAULT_LINE, className = "" }) {
  const half = (
    <span className="kinetic-marquee-half" aria-hidden="true">
      {text.repeat(3)}
    </span>
  );
  return (
    <section className={`kinetic-marquee ${className}`} aria-hidden="true">
      <div className="kinetic-marquee-track">
        {half}
        {half}
      </div>
    </section>
  );
}
