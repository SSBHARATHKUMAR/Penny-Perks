import { useEffect, useState } from "react";
import { Mail, Phone } from "lucide-react";
import LinkedinIcon from "../components/linkedin";
import api from "../services/api";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";
import { COMPANY, LEADERSHIP } from "../lib/content";

/**
 * Team profiles are managed by admins (/api/content/team, draft by default).
 * Nothing is shown until a real, consented profile is published — we do not
 * fabricate names, photos or biographies. Published leadership profiles are
 * defined in content.js alongside the company contact details.
 */
export default function Team() {
  const [members, setMembers] = useState(null);

  useEffect(() => {
    api
      .get("/content/team")
      .then(({ data }) => setMembers(data.items || []))
      .catch(() => setMembers([]));
  }, []);

  const staticNames = new Set(LEADERSHIP.map((m) => m.name.toLowerCase()));
  const leadership = (members || []).filter(
    (m) => m.category === "Leadership" && !staticNames.has(m.name.trim().toLowerCase())
  );
  const team = (members || []).filter((m) => m.category !== "Leadership");

  const Card = ({ m, large }) => (
    <div className="card group p-6 h-full transition-all duration-500 hover:-translate-y-1.5 hover:border-[#3B82F6]">
      <div
        className="mx-auto flex items-center justify-center rounded-full font-display font-black"
        style={{
          width: large ? 112 : 80,
          height: large ? 112 : 80,
          background: "#080B12",
          border: "1px solid #293449",
          color: "#3B82F6",
          fontSize: large ? "2rem" : "1.4rem",
          overflow: "hidden",
        }}
      >
        {m.photoUrl ? (
          <img src={m.photoUrl} alt={m.name} className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.03]" loading="lazy" />
        ) : (
          m.name.split(/\s+/).slice(0, 2).map((n) => n[0]).join("")
        )}
      </div>
      <h3 className="font-display text-xl font-bold mt-4 text-center">{m.name}</h3>
      <p className="text-center text-sm font-semibold" style={{ color: "#60A5FA" }}>{m.designation}</p>
      {m.bio && <p className="mt-3 text-sm leading-relaxed text-center" style={{ color: "#94A3B8" }}>{m.bio}</p>}
      {m.linkedinUrl && (
        <p className="mt-3 text-center">
          <a href={m.linkedinUrl} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-[#60A5FA]">
            <LinkedinIcon size={15} /> LinkedIn
          </a>
        </p>
      )}
    </div>
  );

  const CeoCard = ({ m }) => (
    <article className="card group overflow-hidden p-0 transition-all duration-500 hover:border-[#3B82F6]">
      <div className="grid md:grid-cols-[minmax(0,360px)_1fr]">
        <div className="relative min-h-[420px] overflow-hidden md:min-h-[480px]" style={{ background: "#111827" }}>
          <picture>
            <source
              type="image/webp"
              srcSet={`${m.photoWebpSmall} 800w, ${m.photoWebp} 1200w`}
              sizes="(max-width: 768px) 100vw, 360px"
            />
            <img
              src={m.photoUrlSmall}
              srcSet={`${m.photoUrlSmall} 800w, ${m.photoUrl} 1200w`}
              sizes="(max-width: 768px) 100vw, 360px"
              alt={`${m.name}, ${m.designation} of Penny Perks`}
              className="absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.02]"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
            style={{ background: "linear-gradient(180deg, transparent, rgba(8,11,18,0.55))" }}
            aria-hidden="true"
          />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-10">
          <p className="eyebrow">Leadership</p>
          <h2 className="font-display text-3xl font-black md:text-4xl mt-3">{m.name}</h2>
          <p className="mt-2 text-lg font-semibold" style={{ color: "#60A5FA" }}>{m.designation}</p>
          {m.focus && <p className="mt-2 leading-relaxed" style={{ color: "#C3D2E8" }}>{m.focus}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${m.email || COMPANY.emails.ceo}`}
              className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
              style={{ borderColor: "#293449", color: "#F4F7FC" }}
            >
              <Mail size={16} aria-hidden /> {m.email || COMPANY.emails.ceo}
            </a>
            {m.phone && (
              <a
                href={`tel:${m.phone}`}
                className="inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
                style={{ borderColor: "#293449", color: "#F4F7FC" }}
              >
                <Phone size={16} aria-hidden /> {m.phone}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <Seo title="Team" description="A team of 9 engineers who build, ship and support everything we sell." />
      <PageHero
        serifLead="the people behind the products —"
        title="Team"
        lead="A team of 9 engineers who build, ship and support everything we sell."
      />
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Leadership" />
          <div className="grid gap-5 mb-14">
            {LEADERSHIP.map((m) => (
              <Reveal key={m.name}>
                <CeoCard m={m} />
              </Reveal>
            ))}
            {leadership.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {leadership.map((m) => (
                  <Reveal key={m._id}><Card m={m} large /></Reveal>
                ))}
              </div>
            )}
          </div>

          {members === null ? (
            <p style={{ color: "#94A3B8" }}>Loading team profiles…</p>
          ) : team.length > 0 ? (
            <>
              <SectionHeading title="The team" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {team.map((m) => (
                  <Reveal key={m._id}><Card m={m} /></Reveal>
                ))}
              </div>
            </>
          ) : (
            <Reveal>
              <div className="card p-8 md:p-10 text-center">
                <h2 className="font-display text-2xl font-black">More team profiles coming soon</h2>
                <p className="mt-3 mx-auto max-w-2xl leading-relaxed" style={{ color: "#94A3B8" }}>
                  We publish team names and photographs only with each person&apos;s written consent.
                  The rest of the team will appear here once they are ready — managed by our
                  admin team, without changing this website&apos;s code.
                </p>
                <p className="mt-4 font-mono text-sm" style={{ color: "#60A5FA" }}>9 engineers · Tamil Nadu, India</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
