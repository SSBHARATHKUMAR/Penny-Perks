import { useEffect, useState } from "react";
import LinkedinIcon from "../components/linkedin";
import api from "../services/api";
import { PageHero, Reveal, SectionHeading, Seo } from "../components/ui";

/**
 * Team profiles are managed by admins (/api/content/team, draft by default).
 * Nothing is shown until a real, consented profile is published — we do not
 * fabricate names, photos or biographies.
 */
export default function Team() {
  const [members, setMembers] = useState(null);

  useEffect(() => {
    api
      .get("/content/team")
      .then(({ data }) => setMembers(data.items || []))
      .catch(() => setMembers([]));
  }, []);

  const leadership = (members || []).filter((m) => m.category === "Leadership");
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
          {members === null ? (
            <p style={{ color: "#94A3B8" }}>Loading team profiles…</p>
          ) : members.length === 0 ? (
            <Reveal>
              <div className="card p-8 md:p-10 text-center">
                <h2 className="font-display text-2xl font-black">Profiles coming soon</h2>
                <p className="mt-3 mx-auto max-w-2xl leading-relaxed" style={{ color: "#94A3B8" }}>
                  We publish team names and photographs only with each person&apos;s written consent.
                  Leadership and team profiles will appear here once they are ready — managed by our
                  admin team, without changing this website&apos;s code.
                </p>
                <p className="mt-4 font-mono text-sm" style={{ color: "#60A5FA" }}>9 engineers · Tamil Nadu, India</p>
              </div>
            </Reveal>
          ) : (
            <>
              {leadership.length > 0 && (
                <>
                  <SectionHeading title="Leadership" />
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-14">
                    {leadership.map((m) => (
                      <Reveal key={m._id}><Card m={m} large /></Reveal>
                    ))}
                  </div>
                </>
              )}
              {team.length > 0 && (
                <>
                  <SectionHeading title="The team" />
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {team.map((m) => (
                      <Reveal key={m._id}><Card m={m} /></Reveal>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
