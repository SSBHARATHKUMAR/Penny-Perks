import { Check, Printer, Search, Smartphone } from "lucide-react";

const BILL_LINES = [
  ["Masala Dosa", "×1", "₹120"],
  ["Filter Coffee", "×1", "₹40"],
  ["Idly (2 pc)", "×1", "₹60"],
  ["Pongal", "×1", "₹90"],
  ["Parcel charges", "", "₹10"],
];

/**
 * POS billing interface visual (illustrative product mockup):
 * a terminal showing a Table 4 bill being assembled, with the kitchen
 * ticket and waiter phone that belong to the same order.
 */
export function PosBillingVisual() {
  return (
    <div
      className="relative h-[300px] w-full overflow-hidden rounded-2xl"
      style={{
        background: "linear-gradient(160deg,#1B2635,#101827 65%)",
        border: "1px solid #2A3547",
      }}
      role="img"
      aria-label="Illustrative Penny Perks POS billing screen for Table 4: Masala Dosa, Filter Coffee, Idly, Pongal and parcel charges totalling 336 rupees including GST, with the matching kitchen ticket and waiter phone order."
    >
      {/* Kitchen ticket peeking from behind the terminal's top-left */}
      <div
        className="absolute left-[2%] top-[3%] hidden w-[36%] max-w-[160px] -rotate-[4deg] rounded-lg p-2.5 min-[480px]:block"
        style={{ background: "#F7F6F2", color: "#101827", boxShadow: "0 14px 24px rgba(0,0,0,0.45)" }}
        aria-hidden="true"
      >
        <p className="flex items-center gap-1.5 font-mono text-[0.6rem] font-bold tracking-widest whitespace-nowrap overflow-hidden">
          <Printer size={11} className="shrink-0" style={{ color: "#FF7138" }} /> KOT · TABLE 4
        </p>
        <p className="font-mono text-[0.62rem] mt-1.5 whitespace-nowrap overflow-hidden">1× Masala Dosa</p>
        <p className="font-mono text-[0.62rem] whitespace-nowrap overflow-hidden">1× Filter Coffee</p>
        <p className="font-mono text-[0.58rem] mt-1.5" style={{ color: "#55617A" }}>→ kitchen</p>
      </div>

      {/* Waiter phone leaning at the terminal's left edge */}
      <div
        className="absolute bottom-[5%] left-[2%] hidden w-[24%] max-w-[104px] min-[480px]:block"
        style={{ filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.5))" }}
        aria-hidden="true"
      >
        <div className="rounded-[16px] border p-1.5" style={{ background: "#0c0d10", borderColor: "#333842" }}>
          <div className="rounded-[12px] p-2 text-center" style={{ background: "#17191E" }}>
            <Smartphone className="mx-auto" size={14} style={{ color: "#67D5E8" }} />
            <p className="mt-1 text-[0.58rem] font-bold" style={{ color: "#EAF0F8" }}>Table 4</p>
            <p className="mt-1 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[0.55rem] font-bold" style={{ background: "rgba(103,213,232,0.16)", color: "#67D5E8" }}>
              <Check size={9} strokeWidth={3} /> Order sent
            </p>
          </div>
        </div>
      </div>

      {/* Terminal with the bill */}
      <div className="absolute left-1/2 top-[4%] w-[80%] max-w-[340px] -translate-x-1/2 min-[480px]:w-[68%]" style={{ filter: "drop-shadow(0 22px 30px rgba(0,0,0,0.55))" }}>
        <div className="rounded-[14px] border p-1.5" style={{ background: "#0c0d10", borderColor: "#3A4252" }}>
          <div className="rounded-[10px] p-2.5" style={{ background: "#EAF0F8", color: "#101827" }}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-[0.72rem] font-black">Penny Perks POS</p>
              <span className="rounded-full px-2 py-0.5 text-[0.55rem] font-bold whitespace-nowrap" style={{ background: "#101827", color: "#EAF0F8" }}>Offline · Live</span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-[0.62rem] font-bold" style={{ color: "#55617A" }}>
              <Smartphone size={11} style={{ color: "#FF7138" }} aria-hidden /> Table 4 · Waiter app order
            </p>
            <ul className="mt-2 space-y-0.5 text-[0.7rem]">
              {BILL_LINES.map(([n, q, amt]) => (
                <li key={n} className="flex items-baseline justify-between gap-2">
                  <span>{n} <span style={{ color: "#55617A" }}>{q}</span></span>
                  <span className="font-mono">{amt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 space-y-1 border-t pt-2 text-[0.7rem]" style={{ borderColor: "#CBD6E4" }}>
              <p className="flex justify-between" style={{ color: "#55617A" }}><span>Subtotal</span><span className="font-mono">₹320</span></p>
              <p className="flex justify-between" style={{ color: "#55617A" }}><span>GST (5%)</span><span className="font-mono">₹16</span></p>
              <p className="flex justify-between pt-0.5 text-[0.82rem] font-black"><span>Total</span><span className="font-mono" style={{ color: "#E85D1F" }}>₹336</span></p>
            </div>
          </div>
        </div>
        <div className="mx-auto" style={{ width: "36%", height: 16, background: "linear-gradient(180deg,#26282f,#131418)", clipPath: "polygon(18% 0, 82% 0, 100% 100%, 0 100%)" }} aria-hidden="true" />
      </div>
    </div>
  );
}

const BOOKS = [
  { title: "Thermodynamics", author: "Cengel & Boles", bg: "linear-gradient(160deg,#24405E,#16283F)" },
  { title: "A Brief History of Time", author: "Stephen Hawking", bg: "linear-gradient(160deg,#3D3663,#241E45)" },
  { title: "Wings of Fire", author: "A.P.J. Abdul Kalam", bg: "linear-gradient(160deg,#7A4A21,#4E2E12)" },
  { title: "The Alchemist", author: "Paulo Coelho", bg: "linear-gradient(160deg,#1F5F5B,#123B38)" },
];

/**
 * LMS concept preview (clearly labelled): a digital library interface
 * with search, categories and book covers. Penny Perks LMS is planned
 * for 2027 — this is a concept visual, not a released product shot.
 */
export function LmsConceptVisual() {
  return (
    <div
      className="relative flex h-[240px] w-full flex-col overflow-hidden rounded-2xl p-3.5"
      style={{
        background: "linear-gradient(160deg,#1B2635,#101827 65%)",
        border: "1px solid #2A3547",
      }}
      role="img"
      aria-label="Concept preview of the Penny Perks LMS digital library interface: a search bar, category chips and book covers including Thermodynamics, A Brief History of Time, Wings of Fire and The Alchemist. Penny Perks LMS is coming in 2027."
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-[0.72rem] font-black" style={{ color: "#EAF0F8" }}>Penny Perks LMS</p>
        <span className="rounded-full px-2 py-0.5 text-[0.55rem] font-bold tracking-widest" style={{ border: "1px solid rgba(169,154,251,0.55)", color: "#A99AFB" }}>CONCEPT PREVIEW</span>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-full px-3 py-2" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #2A3547" }} aria-hidden="true">
        <Search size={13} style={{ color: "#67D5E8" }} />
        <span className="truncate text-[0.68rem]" style={{ color: "#8996A8" }}>Search books, authors, topics…</span>
      </div>

      <div className="mt-2.5 flex gap-1.5 overflow-hidden" aria-hidden="true">
        {["All", "Fiction", "Science", "History"].map((c, i) => (
          <span
            key={c}
            className="whitespace-nowrap rounded-full px-2.5 py-1 text-[0.6rem] font-bold"
            style={i === 0 ? { background: "#67D5E8", color: "#101827" } : { border: "1px solid #2A3547", color: "#8996A8" }}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="lms-books mt-3 grid flex-1 grid-cols-4 gap-2" aria-hidden="true">
        {BOOKS.map((b) => (
          <div key={b.title} className="lms-book flex flex-col justify-between rounded-md p-2" style={{ background: b.bg, border: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="font-serif text-[0.62rem] leading-tight" style={{ color: "#EAF0F8" }}>{b.title}</p>
            <p className="text-[0.52rem] leading-tight" style={{ color: "#A9B6CA" }}>{b.author}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" aria-hidden="true">
        {["Cataloguing", "Issue & return", "Student logins"].map((t) => (
          <span key={t} className="rounded-full px-2 py-0.5 text-[0.58rem] font-semibold" style={{ background: "rgba(103,213,232,0.12)", color: "#67D5E8" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}
