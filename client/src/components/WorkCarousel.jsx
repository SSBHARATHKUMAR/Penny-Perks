import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    tag: "Coimbatore · Education",
    title: "psgvg.in",
    number: "~5 min",
    text: "Dyslexia screening in English and Tamil, with separate logins for administrators, schools, teachers and students, subscription payments and emailed PDF reports.",
  },
  {
    tag: "Chennai · Courts",
    title: "DRAT & DRT Chennai",
    number: "Daily cause lists",
    text: "Digital cause-list display boards showing the day's hearings and case status for advocates and litigants.",
  },
  {
    tag: "Tamil Nadu · Restaurants",
    title: "Penny Perks POS outlets",
    number: "Live in 5 outlets",
    text: "Offline-first billing, waiter phone ordering and automatic KOT printing in real restaurant outlets.",
  },
];

/**
 * Drag-to-slide cinematic carousel with progress bar and indicators.
 * Native overflow scrolling keeps it keyboard/touch friendly;
 * pointer drag is layered on top without breaking nesting links.
 */
export default function WorkCarousel() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    const idx = Math.round(el.scrollLeft / Math.max(1, el.clientWidth * 0.72));
    setActive(Math.min(SLIDES.length - 1, Math.max(0, idx)));
  };

  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[Math.max(0, Math.min(SLIDES.length - 1, i))];
    if (card) el.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
  };

  const onPointerDown = (e) => {
    const el = trackRef.current;
    if (!el || e.pointerType === "touch") return;
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => { drag.current.down = false; };

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        data-cursor="DRAG"
        className="work-track flex gap-5 overflow-x-auto pb-4 pt-2 px-1"
        role="region"
        aria-label="Featured customer stories carousel"
        tabIndex={0}
      >
        {SLIDES.map((s, i) => (
          <article
            key={s.title}
            className="card group shrink-0 p-7 md:p-9"
            style={{ width: "min(78vw, 520px)", scrollSnapAlign: "start" }}
            data-cursor="VIEW"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="badge">{s.tag}</span>
              <span className="font-mono text-xs" style={{ color: "#A3A09A" }}>0{i + 1} / 0{SLIDES.length}</span>
            </div>
            <p
              className="font-mono font-bold mt-7 transition-transform duration-500 group-hover:scale-[1.04] origin-left"
              style={{ color: "#FF6A1A", fontSize: "clamp(1.8rem, 4vw, 2.9rem)", lineHeight: 1.05 }}
            >
              {s.number}
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-black mt-3">{s.title}</h3>
            <p className="mt-3 leading-relaxed" style={{ color: "#A3A09A" }}>{s.text}</p>
            <span className="mt-6 inline-block font-mono text-sm transition-transform duration-300 group-hover:translate-x-1" style={{ color: "#FF8A4A" }}>
              <ArrowRight size={15} aria-hidden className="inline" /> case study
            </span>
          </article>
        ))}
        <Link
          to="/customers"
          className="card shrink-0 p-7 md:p-9 flex flex-col justify-center items-start"
          style={{ width: "min(64vw, 360px)", scrollSnapAlign: "start" }}
          data-cursor="VIEW"
        >
          <p className="font-display text-2xl font-black">See all customer work</p>
          <span className="btn-primary mt-6" style={{ padding: "0.7rem 1.3rem" }}>Customers <ArrowRight size={16} aria-hidden /></span>
        </Link>
      </div>

      <div className="flex items-center gap-4 mt-2">
        <div className="flex gap-2">
          <button type="button" className="btn-ghost" style={{ padding: "0.45rem 0.6rem" }} aria-label="Previous slide" onClick={() => goTo(active - 1)}>
            <ChevronLeft size={17} aria-hidden />
          </button>
          <button type="button" className="btn-ghost" style={{ padding: "0.45rem 0.6rem" }} aria-label="Next slide" onClick={() => goTo(active + 1)}>
            <ChevronRight size={17} aria-hidden />
          </button>
        </div>
        <div className="progress-track flex-1" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Carousel progress">
          <div className="progress-bar" style={{ width: `${Math.max(6, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2" aria-hidden="true">
          {SLIDES.map((s, i) => (
            <span
              key={s.title}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? 22 : 8, height: 8,
                background: i === active ? "#FF6A1A" : "#3a3a3a",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
