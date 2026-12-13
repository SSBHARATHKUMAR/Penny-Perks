import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Mail, Bell } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Field, FormStatus, TextInput } from "../components/forms";
import { apiErrorMessage } from "../lib/validate";
import { Seo } from "../components/ui";
import { COMPANY } from "../lib/content";

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");
const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

function Stat({ label, value, sub }) {
  return (
    <div className="card p-5">
      <p className="font-mono text-3xl font-bold" style={{ color: "#FF6A1A" }}>{value}</p>
      <p className="mt-1 font-semibold">{label}</p>
      {sub && <p className="text-xs mt-1" style={{ color: "#A3A09A" }}>{sub}</p>}
    </div>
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
    <div className="min-h-screen" style={{ background: "#0E0E0E", color: "#F5F3EE" }}>
      <Seo title="Your dashboard" />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <header className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div>
            <Link to="/" className="font-display text-xl font-black">Penny<span style={{ color: "#FF6A1A" }}> Perks</span></Link>
            <h1 className="font-display text-3xl md:text-4xl font-black mt-3">
              Welcome{client?.name ? `, ${client.name.split(" ")[0]}` : ""} 👋
            </h1>
            <p className="mt-1 text-sm" style={{ color: "#A3A09A" }}>
              {client?.company ? `${client.company} · ` : ""}{client?.email} · Client ID {client?.clientId || "—"}
            </p>
          </div>
          <button onClick={onLogout} className="btn-ghost" style={{ color: "#ff9a9a" }}>
            <LogOut size={16} aria-hidden /> Logout
          </button>
        </header>

        <FormStatus error={error} />
        {notice && <p role="status" className="rounded-xl px-4 py-3 text-sm mb-4" style={{ border: "1px solid #2e5a3a", color: "#a7e8bc", background: "#0f2417" }}>{notice}</p>}

        {!data ? (
          <p style={{ color: "#A3A09A" }}>Loading your dashboard…</p>
        ) : (
          <>
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6" aria-label="Project overview">
              <Stat label="Total projects" value={stats?.totalProjects ?? 0} />
              <Stat label="Active projects" value={stats?.activeProjects ?? 0} />
              <Stat label="Completed projects" value={stats?.completedProjects ?? 0} />
              <Stat label="Average progress" value={`${stats?.averageProgress ?? 0}%`} />
            </section>

            {projects.length === 0 ? (
              <div className="card p-8 text-center mb-6">
                <h2 className="font-display text-2xl font-black">No projects yet</h2>
                <p className="mt-3 mx-auto max-w-xl text-sm leading-relaxed" style={{ color: "#A3A09A" }}>
                  Your project will appear here as soon as our team creates it. Questions about your order?
                  Email <a className="font-semibold hover:text-[#FF8A4A]" href={`mailto:${COMPANY.support}`}>{COMPANY.support}</a>.
                </p>
              </div>
            ) : (
              <section className="space-y-5 mb-6" aria-label="Your projects">
                {projects.map((p) => (
                  <article key={p._id} className="card p-6 md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-2xl font-black">{p.name}</h2>
                        <p className="text-sm mt-1" style={{ color: "#A3A09A" }}>
                          {p.projectType || "Project"} · Started {fmtDate(p.startDate)} · Expected {fmtDate(p.expectedCompletion)}
                        </p>
                      </div>
                      <span className="badge badge-brand">{p.status}</span>
                    </div>
                    {p.description && <p className="mt-3 text-sm leading-relaxed" style={{ color: "#C9C6BF" }}>{p.description}</p>}

                    <div className="mt-5">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-semibold">Progress</span>
                        <span className="font-mono" style={{ color: "#FF8A4A" }}>{p.progress || 0}%</span>
                      </div>
                      <div className="progress-track"><div className="progress-bar" style={{ width: `${p.progress || 0}%` }} /></div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3 mt-6 text-sm">
                      <div>
                        <h3 className="font-display font-bold mb-2">Milestones</h3>
                        {(p.milestones || []).length === 0 ? <p style={{ color: "#A3A09A" }}>No milestones yet.</p> : (
                          <ul className="space-y-2">
                            {(p.milestones || []).map((m) => (
                              <li key={m._id} className="flex items-start justify-between gap-2">
                                <span>{m.status === "Completed" ? "✓ " : "○ "}{m.title}</span>
                                <span className="font-mono text-xs shrink-0" style={{ color: "#A3A09A" }}>{fmtDate(m.dueDate)} · {m.status}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div>
                        <h3 className="font-display font-bold mb-2">Deliverables</h3>
                        {(p.deliverables || []).length === 0 ? <p style={{ color: "#A3A09A" }}>Nothing delivered yet.</p> : (
                          <ul className="space-y-2">
                            {(p.deliverables || []).map((d) => (
                              <li key={d._id}>
                                {d.url ? (
                                  <a href={d.url} target="_blank" rel="noreferrer" className="font-semibold hover:text-[#FF8A4A]">{d.title} ↗</a>
                                ) : <span>{d.title}</span>}
                                <span className="block text-xs" style={{ color: "#A3A09A" }}>{d.status}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div>
                        <h3 className="font-display font-bold mb-2">Payment</h3>
                        <p><span className="badge badge-brand">{p.paymentStatus}</span></p>
                        <p className="mt-2 font-mono">{money(p.amountPaid)} paid of {money(p.budget)}</p>
                        <p className="text-xs mt-1" style={{ color: "#A3A09A" }}>Questions about billing? {COMPANY.emails.sales}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}

            <div className="grid gap-5 lg:grid-cols-2 mb-6">
              <section className="card p-6" aria-label="Upcoming milestones">
                <h2 className="font-display text-xl font-black mb-4">Upcoming milestones</h2>
                {milestones.length === 0 ? (
                  <p className="text-sm" style={{ color: "#A3A09A" }}>No upcoming milestones right now.</p>
                ) : (
                  <ul className="space-y-3 text-sm">
                    {milestones.map((m, i) => (
                      <li key={i} className="flex justify-between gap-3">
                        <span>{m.title}<span className="block text-xs" style={{ color: "#A3A09A" }}>{m.projectName}</span></span>
                        <span className="font-mono text-xs shrink-0" style={{ color: "#FF8A4A" }}>{fmtDate(m.dueDate)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="card p-6" aria-label="Notifications">
                <h2 className="font-display text-xl font-black mb-4 flex items-center gap-2"><Bell size={18} aria-hidden /> Notifications</h2>
                {notifications.length === 0 ? (
                  <p className="text-sm" style={{ color: "#A3A09A" }}>You&apos;re all caught up.</p>
                ) : (
                  <ul className="space-y-3 text-sm">
                    {notifications.slice(0, 6).map((n) => (
                      <li key={n._id} className="flex items-start justify-between gap-3">
                        <span>
                          <strong>{n.title}</strong>
                          <span className="block" style={{ color: "#A3A09A" }}>{n.message}</span>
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
                <h2 className="font-display text-xl font-black mb-4">Account &amp; profile</h2>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); act(async () => { await api.patch("/clients/me", profile); await refresh(); }, "Profile saved."); }}>
                  <Field label="Name"><TextInput value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></Field>
                  <Field label="Company"><TextInput value={profile.company} onChange={(e) => setProfile({ ...profile, company: e.target.value })} /></Field>
                  <Field label="Phone"><TextInput value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></Field>
                  <Field label="Email (managed by Penny Perks)"><TextInput value={client?.email || ""} disabled aria-readonly /></Field>
                  <button className="btn-primary" type="submit" style={{ padding: "0.6rem 1.2rem" }}>Save profile</button>
                </form>
              </section>

              <section className="card p-6" aria-label="Password and support">
                <h2 className="font-display text-xl font-black mb-4">Password</h2>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); act(async () => { await api.post("/auth/change-password", pw); setPw({ currentPassword: "", newPassword: "" }); }, "Password changed."); }}>
                  <Field label="Current password"><TextInput type="password" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} autoComplete="current-password" /></Field>
                  <Field label="New password (min. 8 characters)"><TextInput type="password" required value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} autoComplete="new-password" /></Field>
                  <button className="btn-primary" type="submit" style={{ padding: "0.6rem 1.2rem" }}>Change password</button>
                </form>
                <div className="mt-6 pt-5 text-sm" style={{ borderTop: "1px solid #262626", color: "#A3A09A" }}>
                  <p className="flex items-center gap-2"><Mail size={15} aria-hidden /> Support: <a className="font-semibold hover:text-[#FF8A4A]" href={`mailto:${COMPANY.support}`}>{COMPANY.support}</a></p>
                  <p className="mt-1">Sales &amp; billing: {COMPANY.emails.sales} · General: {COMPANY.emails.general}</p>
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
