import { useEffect, useState } from "react";
import api from "../services/api";
import { Field, FormStatus, Select, TextInput, Textarea } from "../components/forms";
import { PageHero, PhotoFigure, Reveal, SectionHeading, Seo } from "../components/ui";
import { ScrollWord } from "../components/Kinetic";
import { photoSrcSet, photoWebp } from "../components/AuroraStory";
import { isEmail, isNonEmpty, validateFile, apiErrorMessage } from "../lib/validate";
import { COMPANY } from "../lib/content";

const AREAS = [
  "Software Engineering Intern (full-stack)",
  "Sales & Customer Success Intern",
  "Design Intern",
  "General application",
];

export default function Careers() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", college: "", position: AREAS[0],
    degree: "", experience: "", skills: "", github: "", linkedin: "", coverLetter: "",
  });
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [apiError, setApiError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    api.get("/content/jobs").then(({ data }) => setJobs(data.items || [])).catch(() => setJobs([]));
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === "sending") return;
    const e = {};
    if (!isNonEmpty(form.fullName)) e.fullName = "Full name is required";
    if (!isEmail(form.email)) e.email = "A valid email is required";
    const fileErr = validateFile(file);
    if (fileErr) e.resume = fileErr;
    setErrors(e);
    setApiError("");
    setSuccessMsg("");
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("internshipRole", form.position);
      if (file) fd.append("resume", file);
      setProgress(0);
      const { data } = await api.post("/internships", fd, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (ev) => {
          if (ev.total) setProgress(Math.round((ev.loaded / ev.total) * 100));
        },
      });
      setStatus("idle");
      setSuccessMsg(`Application submitted${data.application?.applicationId ? ` (${data.application.applicationId})` : ""}. We'll be in touch.`);
      setForm({ fullName: "", email: "", phone: "", college: "", position: AREAS[0], degree: "", experience: "", skills: "", github: "", linkedin: "", coverLetter: "" });
      setFile(null);
      document.getElementById("resume-input") && (document.getElementById("resume-input").value = "");
    } catch (err) {
      setStatus("idle");
      setApiError(apiErrorMessage(err, "Could not submit your application. Please try again."));
    }
  };

  return (
    <>
      <Seo title="Careers" description="Build software that small businesses actually love. Apply for internships at Penny Perks." />
      <PageHero
        serifLead="work that matters —"
        title="Careers"
        lead="Good work happens when good people build together. We’re a small team that ships fast, talks to customers, and owns what we build."
      />

      {/* WORKPLACE BAND — wide collaborative photography under the hero */}
      <section className="px-5 pb-16" aria-label="Inside a working team">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <PhotoFigure
              src="/images/photos/careers-workplace-800.jpg"
              webpSrc={photoWebp("/images/photos/careers-workplace-800")}
              srcSet={photoSrcSet("/images/photos/careers-workplace")}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              alt="Teammates talking across desks with a laptop showing code in an open-plan workspace — illustrative photograph."
              caption="Illustrative photograph — questions asked out loud, code reviewed together, features owned end to end."
              direction="up"
              pattern="drift"
              parallax={2}
              objectPosition="50% 42%"
              imgClassName="aspect-[4/3] md:aspect-[21/9]"
            />
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 pb-16">
        <ScrollWord tone="dark" className="absolute -left-6 top-24 text-[clamp(7rem,17vw,14rem)]">GROW</ScrollWord>
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading title="Why join Penny Perks" />
          <div className="grid items-stretch gap-6 lg:grid-cols-[0.85fr_1.5fr]">
            <Reveal dir="left">
              <PhotoFigure
                direction="left"
                parallax={1}
                pattern="drift"
                src="/images/code-desk.jpg"
                alt="An engineer's desk with two monitors showing code and dashboards, a notebook, headphones and a phone — illustrative workspace photo."
                caption="Illustrative workspace — build software real customers use, and own it end to end."
                imgClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[320px]"
              />
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Real users from day one", "Your work goes to real restaurants, schools and institutions — not a demo folder."],
              ["Ownership of whole features", "You own what you build, end to end."],
              ["Mentorship", "Learn from engineers who ship and support live products."],
              ["Flexible hours around college", "Built for students who are still studying."],
            ].map(([t, x], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="card card-static career-card p-6 h-full">
                  <span className="type-numeric text-sm" style={{ color: "#D4D4D4", fontWeight: 600 }}>0{i + 1}</span>
                  <h3 className="type-card-title mt-3">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>{x}</p>
                </div>
              </Reveal>
            ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Open roles & internships" />
          {jobs.length === 0 ? (
            <Reveal>
              <div className="card p-7">
                <p className="leading-relaxed" style={{ color: "#A3A3A3" }}>
                  No specific openings are listed right now. We still welcome general applications —
                  especially for software engineering (full-stack), sales &amp; customer success, and design
                  internships. Use the form below, or write to{" "}
                  <a className="font-semibold hover:text-[#FFFFFF]" href={`mailto:${COMPANY.emails.careers}`}>{COMPANY.emails.careers}</a>.
                  For general questions, email{" "}
                  <a className="font-semibold hover:text-[#FFFFFF]" href={`mailto:${COMPANY.emails.general}`}>{COMPANY.emails.general}</a>.
                </p>
                <p className="mt-3 text-sm" style={{ color: "#A3A3A3" }}>
                  Stipend, location and duration for each role are confirmed in writing before you start.
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {jobs.map((j, i) => (
                <Reveal key={j._id} delay={i * 0.1}>
                  <div className="card card-static p-6 h-full">
                    <span className="badge">{j.type}</span>
                    <h3 className="type-card-title mt-3">{j.title}</h3>
                    <p className="type-meta mt-1.5" style={{ color: "#D4D4D4" }}>{[j.department, j.location].filter(Boolean).join(" · ")}</p>
                    {j.description && <p className="mt-3 text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>{j.description}</p>}
                    {j.requirements && <p className="mt-2 text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>You&apos;ll need: {j.requirements}</p>}
                    <a href="#apply" className="btn-text mt-4">Apply for this role <span aria-hidden="true">→</span></a>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="How hiring works" eyebrow="Apply · a short call · a small take-home task · meet the team" />
        </div>
      </section>

      <section id="apply" className="scroll-mt-28 px-5 pb-10">
        <div className="mx-auto max-w-3xl">
          <SectionHeading serifLead="apply now —" title="Application form" />
          <form onSubmit={submit} noValidate className="card space-y-4 p-6 md:p-8" aria-label="Internship application form">
            <div>
              <div className="type-meta flex items-center justify-between" style={{ color: "#A3A3A3" }}>
                <span>APPLICATION PROGRESS</span>
                <span style={{ color: "#D4D4D4" }}>{Math.round(([form.fullName, form.email, form.phone, form.college].filter((v) => v.trim()).length / 4) * 100)}%</span>
              </div>
              <div className="progress-track mt-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(([form.fullName, form.email, form.phone, form.college].filter((v) => v.trim()).length / 4) * 100)} aria-label="Application completion">
                <div
                  className="progress-bar"
                  style={{
                    width: `${([form.fullName, form.email, form.phone, form.college].filter((v) => v.trim()).length / 4) * 100}%`,
                    transition: "width 0.45s cubic-bezier(0.22,1,0.36,1)",
                  }}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name *" error={errors.fullName}>
                <TextInput value={form.fullName} onChange={set("fullName")} placeholder="Your full name" autoComplete="name" required />
              </Field>
              <Field label="Email *" error={errors.email}>
                <TextInput type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" required />
              </Field>
              <Field label="Phone">
                <TextInput type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 …" autoComplete="tel" inputMode="tel" />
              </Field>
              <Field label="College">
                <TextInput value={form.college} onChange={set("college")} placeholder="College / institution" />
              </Field>
              <Field label="Position / internship area">
                <Select value={form.position} onChange={set("position")}>
                  {AREAS.map((a) => <option key={a}>{a}</option>)}
                </Select>
              </Field>
              <Field label="Degree / course">
                <TextInput value={form.degree} onChange={set("degree")} placeholder="e.g. B.E. Computer Science" />
              </Field>
              <Field label="Skills (comma separated)">
                <TextInput value={form.skills} onChange={set("skills")} placeholder="React, Node.js, …" />
              </Field>
              <Field label="Experience">
                <TextInput value={form.experience} onChange={set("experience")} placeholder="Projects, internships — briefly" />
              </Field>
              <Field label="GitHub / portfolio URL">
                <TextInput value={form.github} onChange={set("github")} placeholder="https://github.com/…" inputMode="url" />
              </Field>
              <Field label="LinkedIn URL">
                <TextInput value={form.linkedin} onChange={set("linkedin")} placeholder="https://linkedin.com/in/…" inputMode="url" />
              </Field>
            </div>
            <Field label="Cover letter">
              <Textarea value={form.coverLetter} onChange={set("coverLetter")} rows={5} placeholder="Why Penny Perks? What would you like to build?" />
            </Field>
            <Field label="Resume (PDF/DOC/PNG/JPG/ZIP, max 5 MB)" htmlFor="resume-input" error={errors.resume} hint={file ? `Selected: ${file.name}` : "Optional, but encouraged. Drag & drop or click to choose."}>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped) setFile(dropped);
                }}
               
                style={{
                  borderRadius: 14,
                  border: dragOver ? "2px dashed #D4D4D4" : "1px dashed #A3A3A3",
                  background: dragOver ? "rgba(212, 212, 212,0.08)" : "transparent",
                  padding: 6,
                  transition: "all 0.25s ease",
                  transform: dragOver ? "scale(1.01)" : "none",
                }}
              >
                <input
                  id="resume-input"
                  type="file"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip"
                  className="field-input"
                  aria-invalid={errors.resume ? true : undefined}
                  aria-describedby={errors.resume ? "resume-input-error" : "resume-input-hint"}
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>
              {status === "sending" && (
                <div className="progress-track mt-3" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Upload progress">
                  <div className="progress-bar" style={{ width: `${progress}%`, transition: "width 0.2s ease" }} />
                </div>
              )}
            </Field>
            <FormStatus error={apiError} success={successMsg} />
            <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "sending"}>
              {status === "sending" && <span className="btn-spinner" aria-hidden="true" />}
              {status === "sending" ? "Submitting…" : "Submit application"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
