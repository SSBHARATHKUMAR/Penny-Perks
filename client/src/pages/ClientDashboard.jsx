import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Mail, Bell } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Field, FormStatus, TextInput } from "../components/forms";
import { apiErrorMessage } from "../lib/validate";
import { Seo } from "../components/ui";
import { COMPANY } from "../lib/content";
import { motion } from "framer-motion";
import { Skeleton } from "../motion/primitives";

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");
const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

function Stat({ label, value, sub, index = 0 }) {
  return (
    <motion.div
      className="card card-static p-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="type-numeric text-3xl" style={{ color: "#D4D4D4" }}>{value}</p>
      <p className="mt-1 font-semibold">{label}</p>
      {sub && <p className="type-meta mt-1" style={{ color: "#A3A3A3", fontWeight: 500 }}>{sub}</p>}
    </motion.div>
  );
}

export default function ClientDashboard() {
  const { user, logout, refresh } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [profile, setProfile] = useState({ name: "", phone: "", company: "" });
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });

  const load = useCallback(async () => {
    try {
      const { data: d } = await api.get("/dashboard/client");
      setData(d);
      if (d.client) setProfile({ name: d.client.name || "", phone: d.client.phone || "", company: d.client.company || "" });
    } catch (err) {
      setError(apiErrorMessage(err, "Could not load your dashboard."));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const onLogout = async () => {
    await logout();
    navigate("/client/login", { replace: true });
  };

  const act = async (fn, msg) => {
    setError(""); setNotice("");
    try {
      await fn();
      if (msg) setNotice(msg);
      await load();
    } catch (err) {
      setError(apiErrorMessage(err, "Something went wrong."));
    }
  };

  const client = data?.client;
  const stats = data?.stats;
  const projects = data?.projects || [];
  const milestones = data?.upcomingMilestones || [];
  const notifications = data?.notifications || [];

  return (
    <div className="min-h-screen" style={{ background: "var(--grad-midnight)", backgroundColor: "#050505", color: "#F5F5F2" }}>
      <Seo title="Your dashboard" />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <header className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div>
            <Link to="/" className="font-display text-xl font-bold inline-flex items-center gap-2.5"><img src="/images/logo-pp.png" alt="" width={35} height={32} loading="lazy" decoding="async" style={{ height: 32, width: "auto", display: "block" }} />Penny<span style={{ color: "#D4D4D4" }}> Perks</span></Link>
            <h1 className="type-display mt-3">
              Welcome{client?.name ? `, ${client.name.split(" ")[0]}` : ""}{" "}
              <span aria-hidden="true" className="emoji-mono">👋</span>
            </h1>
            <p className="mt-1 text-sm" style={{ color: "#A3A3A3" }}>
              {client?.company ? `${client.company} · ` : ""}{client?.email} · Client ID {client?.clientId || "—"}
            </p>
          </div>
          <button onClick={onLogout} className="btn-ghost" style={{ color: "#D4D4D4" }}>
            <LogOut size={16} aria-hidden /> Logout
          </button>
        </header>

        <FormStatus error={error} />
        {notice && <p role="status" className="rounded-xl px-4 py-3 text-sm mb-4" style={{ border: "1px solid #737373", color: "#D4D4D4", background: "#080808" }}>{notice}</p>}

        {!data ? (
          <div className="space-y-4" aria-label="Loading dashboard">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => <Skeleton key={i} style={{ height: 104 }} />)}
            </div>
            <Skeleton style={{ height: 240 }} />
            <Skeleton style={{ height: 180 }} />
          </div>
        ) : (
          <>
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6" aria-label="Project overview">
              <Stat index={0} label="Total projects" value={stats?.totalProjects ?? 0} />
              <Stat index={1} label="Active projects" value={stats?.activeProjects ?? 0} />
              <Stat index={2} label="Completed projects" value={stats?.completedProjects ?? 0} />
              <motion.div
                className="card card-static p-5 flex items-center gap-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.21, ease: [0.22, 1, 0.36, 1] }}
              >
                <svg width="76" height="76" viewBox="0 0 76 76" role="img" aria-label={`Average progress ${stats?.averageProgress ?? 0}%`}>
                  <circle cx="38" cy="38" r="32" fill="none" stroke="#303030" strokeWidth="7" />
                  <motion.circle
                    cx="38" cy="38" r="32" fill="none" stroke="#D4D4D4" strokeWidth="7" strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 32}
                    initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 32 * (1 - (stats?.averageProgress ?? 0) / 100) }}
                    transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    transform="rotate(-90 38 38)"
                  />
                  <text x="38" y="43" textAnchor="middle" fill="#F5F5F2" fontSize="15" fontWeight="700" fontFamily="Sora Variable, Sora, sans-serif">
                    {stats?.averageProgress ?? 0}%
                  </text>
                </svg>
                <div>
                  <p className="font-semibold">Average progress</p>
                  <p className="text-xs mt-1" style={{ color: "#A3A3A3" }}>Across your {stats?.totalProjects ?? 0} project{(stats?.totalProjects ?? 0) === 1 ? "" : "s"}</p>
                </div>
              </motion.div>
            </section>

            {projects.length === 0 ? (
              <div className="card p-8 text-center mb-6">
                <h2 className="type-subhead">No projects yet</h2>
                <p className="mt-3 mx-auto max-w-xl text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>
                  Your project will appear here as soon as our team creates it. Questions about your order?
                  Email <a className="font-semibold hover:text-[#FFFFFF]" href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a>.
                </p>
              </div>
            ) : (
              <section className="space-y-5 mb-6" aria-label="Your projects">
                {projects.map((p) => (
                  <article key={p._id} className="card p-6 md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="type-subhead">{p.name}</h2>
                        <p className="text-sm mt-1" style={{ color: "#A3A3A3" }}>
                          {p.projectType || "Project"} · Started {fmtDate(p.startDate)} · Expected {fmtDate(p.expectedCompletion)}
                        </p>
                      </div>
                      <span className="badge badge-brand">{p.status}</span>
                    </div>
                    {p.description && <p className="mt-3 text-sm leading-relaxed" style={{ color: "#D4D4D4" }}>{p.description}</p>}

                    <div className="mt-5">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-semibold">Progress</span>
                        <span className="type-numeric" style={{ color: "#D4D4D4" }}>{p.progress || 0}%</span>
                      </div>
                      <div className="progress-track"><motion.div className="progress-bar" initial={{ width: 0 }} animate={{ width: `${p.progress || 0}%` }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} /></div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3 mt-6 text-sm">
                      <div>
                        <h3 className="type-card-title mb-2">Milestones</h3>
                        {(p.milestones || []).length === 0 ? <p style={{ color: "#A3A3A3" }}>No milestones yet.</p> : (
                          <ul className="space-y-2">
                            {(p.milestones || []).map((m, i) => (
                              <li key={m._id || `${p._id || "project"}-milestone-${i}`} className="flex items-start justify-between gap-2">
                                <span>{m.status === "Completed" ? "✓ " : "○ "}{m.title}</span>
                                <span className="type-meta shrink-0" style={{ color: "#A3A3A3", fontWeight: 500 }}>{fmtDate(m.dueDate)} · {m.status}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div>
                        <h3 className="type-card-title mb-2">Deliverables</h3>
                        {(p.deliverables || []).length === 0 ? <p style={{ color: "#A3A3A3" }}>Nothing delivered yet.</p> : (
                          <ul className="space-y-2">
                            {(p.deliverables || []).map((d) => (
                              <li key={d._id}>
                                {d.url ? (
                                  <a href={d.url} target="_blank" rel="noreferrer" className="font-semibold hover:text-[#FFFFFF]">{d.title} ↗</a>
                                ) : <span>{d.title}</span>}
                                <span className="block text-xs" style={{ color: "#A3A3A3" }}>{d.status}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div>
                        <h3 className="type-card-title mb-2">Payment</h3>
                        <p><span className="badge badge-brand">{p.paymentStatus}</span></p>
                        <p className="type-numeric mt-2 text-base">{money(p.amountPaid)} <span style={{ fontFamily: "var(--font-body)", fontWeight: 400, letterSpacing: 0 }}>paid of</span> {money(p.budget)}</p>
                        <p className="text-xs mt-1" style={{ color: "#A3A3A3" }}>Questions about billing? {COMPANY.emails.support}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}

            <div className="grid gap-5 lg:grid-cols-2 mb-6">
              <section className="card p-6" aria-label="Upcoming milestones">
                <h2 className="type-subhead mb-4">Upcoming milestones</h2>
                {milestones.length === 0 ? (
                  <p className="text-sm" style={{ color: "#A3A3A3" }}>No upcoming milestones right now.</p>
                ) : (
                  <ul className="space-y-3 text-sm">
                    {milestones.map((m, i) => (
                      <li key={i} className="flex justify-between gap-3">
                        <span>{m.title}<span className="block text-xs" style={{ color: "#A3A3A3" }}>{m.projectName}</span></span>
                        <span className="type-meta shrink-0" style={{ color: "#D4D4D4" }}>{fmtDate(m.dueDate)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="card p-6" aria-label="Notifications">
                <h2 className="type-subhead mb-4 flex items-center gap-2"><Bell size={18} aria-hidden /> Notifications</h2>
                {notifications.length === 0 ? (
                  <p className="text-sm" style={{ color: "#A3A3A3" }}>You&apos;re all caught up.</p>
                ) : (
                  <ul className="space-y-3 text-sm">
                    {notifications.slice(0, 6).map((n) => (
                      <li key={n._id} className="flex items-start justify-between gap-3">
                        <span>
                          <strong>{n.title}</strong>
                          <span className="block" style={{ color: "#A3A3A3" }}>{n.message}</span>
                        </span>
                        {!n.isRead && (
                          <button className="btn-ghost shrink-0" style={{ padding: "0.3rem 0.7rem" }}
                            onClick={() => act(() => api.patch(`/notifications/${n._id}/read`))}>Mark read</button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <section className="card p-6" aria-label="Account details and profile settings">
                <h2 className="type-subhead mb-4">Account &amp; profile</h2>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); act(async () => { await api.patch("/clients/me", profile); await refresh(); }, "Profile saved."); }}>
                  <Field label="Name"><TextInput value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></Field>
                  <Field label="Company"><TextInput value={profile.company} onChange={(e) => setProfile({ ...profile, company: e.target.value })} /></Field>
                  <Field label="Phone"><TextInput value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></Field>
                  <Field label="Email (managed by Penny Perks)"><TextInput value={client?.email || ""} disabled aria-readonly /></Field>
                  <button className="btn-primary" type="submit" style={{ padding: "0.6rem 1.2rem" }}>Save profile</button>
                </form>
              </section>

              <section className="card p-6" aria-label="Password and support">
                <h2 className="type-subhead mb-4">Password</h2>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); act(async () => { await api.post("/auth/change-password", pw); setPw({ currentPassword: "", newPassword: "" }); }, "Password changed."); }}>
                  <Field label="Current password"><TextInput type="password" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} autoComplete="current-password" /></Field>
                  <Field label="New password (min. 8 characters)"><TextInput type="password" required value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} autoComplete="new-password" /></Field>
                  <button className="btn-primary" type="submit" style={{ padding: "0.6rem 1.2rem" }}>Change password</button>
                </form>
                <div className="mt-6 pt-5 text-sm" style={{ borderTop: "1px solid #303030", color: "#A3A3A3" }}>
                  <p className="flex items-center gap-2"><Mail size={15} aria-hidden /> Support: <a className="font-semibold hover:text-[#FFFFFF]" href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a></p>
                  <p className="mt-1">Billing &amp; general: {COMPANY.emails.general}</p>
                  <p className="mt-1">Signed in as {user?.account?.email}</p>
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
