import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, IndianRupee, Users, FolderKanban, Bell,
  Globe, Settings, LogOut, Download, Trash2, Search, CheckCircle2, XCircle,
} from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Field, FormStatus, Select, TextInput, Textarea } from "../components/forms";
import { apiErrorMessage } from "../lib/validate";
import { Seo } from "../components/ui";
import { motion } from "framer-motion";
import { Skeleton } from "../motion/primitives";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "internships", label: "Internship Applications", icon: FileText },
  { id: "pricing", label: "Pricing Requests", icon: IndianRupee },
  { id: "clients", label: "Clients", icon: Users },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "content", label: "Website Content", icon: Globe },
  { id: "settings", label: "Settings", icon: Settings },
];

const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");
const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

function StatCard({ label, value, sub, index = 0 }) {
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

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#A3A3A3" }} aria-hidden />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="field-input"
        style={{ paddingLeft: "2.2rem" }}
        aria-label={placeholder}
      />
    </div>
  );
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState({});
  const [internships, setInternships] = useState([]);
  const [pricing, setPricing] = useState([]);
  const [clients, setClients] = useState([]);
  const [projects, setProjects] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [team, setTeam] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [posts, setPosts] = useState([]);

  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [detailId, setDetailId] = useState(null);
  const [notesDraft, setNotesDraft] = useState({});

  const load = useCallback(async () => {
    setError("");
    try {
      const [dash, ints, prices, cls, projs, notifs, tm, jb, ps] = await Promise.all([
        api.get("/dashboard/admin"),
        api.get("/internships?limit=100"),
        api.get("/pricing"),
        api.get("/clients?limit=100"),
        api.get("/projects"),
        api.get("/notifications"),
        api.get("/content/admin/team"),
        api.get("/content/admin/jobs"),
        api.get("/content/admin/posts"),
      ]);
      setStats(dash.data.stats);
      setRecent(dash.data.recent || {});
      setInternships(ints.data.applications || []);
      setPricing(prices.data.requests || []);
      setClients(cls.data.clients || []);
      setProjects(projs.data.projects || []);
      setNotifications(notifs.data.notifications || []);
      setTeam(tm.data.items || []);
      setJobs(jb.data.items || []);
      setPosts(ps.data.posts || []);
    } catch (err) {
      setError(apiErrorMessage(err, "Could not load admin data."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const act = async (fn, successMsg) => {
    setError(""); setNotice("");
    try {
      await fn();
      if (successMsg) setNotice(successMsg);
      await load();
    } catch (err) {
      setError(apiErrorMessage(err, "Action failed."));
    }
  };

  const onLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const filteredInternships = useMemo(() => {
    return internships.filter((a) => {
      if (statusFilter && a.status !== statusFilter) return false;
      if (!q) return true;
      const s = q.toLowerCase();
      return [a.fullName, a.email, a.college, (a.skills || []).join(" ")].join(" ").toLowerCase().includes(s);
    });
  }, [internships, q, statusFilter]);

  const filteredPricing = useMemo(() => {
    return pricing.filter((r) => {
      if (statusFilter && r.status !== statusFilter) return false;
      if (!q) return true;
      return [r.name, r.email, r.company, r.projectType].join(" ").toLowerCase().includes(q.toLowerCase());
    });
  }, [pricing, q, statusFilter]);

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      if (statusFilter && c.status !== statusFilter) return false;
      if (!q) return true;
      return [c.name, c.email, c.company, c.clientId].join(" ").toLowerCase().includes(q.toLowerCase());
    });
  }, [clients, q, statusFilter]);

  const clientName = (idOrObj) => {
    const id = typeof idOrObj === "object" ? idOrObj?._id : idOrObj;
    const found = clients.find((c) => String(c._id) === String(id));
    return found ? `${found.name}${found.company ? ` (${found.company})` : ""}` : (idOrObj?.name || "—");
  };

  const unread = notifications.filter((n) => !n.isRead).length;

  /* ---------- sub-renderers ---------- */

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} label="Total clients" value={stats?.totalClients ?? "—"} sub={`${stats?.activeClients ?? 0} active`} />
        <StatCard index={1} label="Total projects" value={stats?.totalProjects ?? "—"} sub={`${stats?.activeProjects ?? 0} active`} />
        <StatCard index={2} label="New internship applications (30d)" value={stats?.newInternships30d ?? "—"} />
        <StatCard index={3} label="Pending pricing requests" value={stats?.pendingPricingRequests ?? "—"} sub={`${stats?.approvedPricingRequests ?? 0} approved · ${stats?.rejectedPricingRequests ?? 0} rejected`} />
        <StatCard index={4} label="Recorded project payments" value={money(stats?.recordedPaidTotal)} sub={`of ${money(stats?.recordedBudgetTotal)} budgeted (project records)`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card card-static p-5">
          <h3 className="type-card-title mb-3">Recent activity</h3>
          <ul className="space-y-2 text-sm" style={{ color: "#D4D4D4" }}>
            {(recent.notifications || []).slice(0, 6).map((n) => (
              <li key={n._id} className="flex justify-between gap-3">
                <span>{n.title} — {n.message}</span>
                <span className="type-meta shrink-0" style={{ color: "#A3A3A3", fontWeight: 500 }}>{fmtDate(n.createdAt)}</span>
              </li>
            ))}
            {(recent.notifications || []).length === 0 && <li style={{ color: "#A3A3A3" }}>No activity yet.</li>}
          </ul>
        </div>
        <div className="card card-static p-5">
          <h3 className="type-card-title mb-3">Pipeline</h3>
          <div className="space-y-3 text-sm">
            {[
              ["Internship applications", internships.length],
              ["Pricing requests", pricing.length],
              ["Projects", projects.length],
              ["Clients", clients.length],
            ].map(([label, v]) => {
              const max = Math.max(1, internships.length, pricing.length, projects.length, clients.length);
              return (
                <div key={label}>
                  <div className="flex justify-between mb-1"><span>{label}</span><span className="type-numeric">{v}</span></div>
                  <div className="progress-track"><motion.div className="progress-bar" initial={{ width: 0 }} animate={{ width: `${Math.round((v / max) * 100)}%` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }} /></div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs" style={{ color: "#A3A3A3" }}>Revenue figures come only from project payment records.</p>
        </div>
      </div>
    </div>
  );

  const renderInternships = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[220px]"><SearchBar value={q} onChange={setQ} placeholder="Search applicants, college, skills…" /></div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: 200 }} aria-label="Filter by status">
          <option value="">All statuses</option>
          {["Applied", "Reviewed", "Shortlisted", "Interviewing", "Selected", "Rejected"].map((s) => <option key={s}>{s}</option>)}
        </Select>
      </div>
      <div className="card overflow-x-auto p-2">
        <table className="table-base min-w-[720px]">
          <thead><tr><th>Applicant</th><th>College / Role</th><th>Skills</th><th>Status</th><th>Applied</th><th>Resume</th><th>Actions</th></tr></thead>
          <tbody>
            {filteredInternships.map((a) => (
              <React.Fragment key={a._id}>
                <tr>
                  <td><strong>{a.fullName}</strong><br /><span style={{ color: "#A3A3A3" }}>{a.email}</span></td>
                  <td>{a.college || "—"}<br /><span style={{ color: "#A3A3A3" }}>{a.position || a.internshipRole || "—"}</span></td>
                  <td>{(a.skills || []).join(", ") || "—"}</td>
                  <td><span className="badge badge-brand">{a.status}</span></td>
                  <td>{fmtDate(a.createdAt)}</td>
                  <td>
                    <a className="inline-flex items-center gap-1 font-semibold hover:text-[#FFFFFF]" href={`${api.defaults.baseURL}/internships/${a._id}/resume`} target="_blank" rel="noreferrer">
                      <Download size={14} aria-hidden /> Resume
                    </a>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn-ghost" style={{ padding: "0.35rem 0.8rem" }} onClick={() => { setDetailId(detailId === a._id ? null : a._id); setNotesDraft((d) => ({ ...d, [a._id]: a.adminNotes || "" })); }}>
                        {detailId === a._id ? "Close" : "Details"}
                      </button>
                      <button className="btn-ghost" style={{ padding: "0.35rem 0.8rem", color: "#D4D4D4" }} aria-label={`Delete ${a.fullName}`}
                        onClick={() => window.confirm(`Delete application from ${a.fullName}?`) && act(() => api.delete(`/internships/${a._id}`), "Application deleted.")}>
                        <Trash2 size={14} aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
                {detailId === a._id && (
                  <tr>
                    <td colSpan={7} style={{ background: "#050505" }}>
                      <div className="grid gap-4 md:grid-cols-2 p-2 text-sm">
                        <div className="space-y-1" style={{ color: "#D4D4D4" }}>
                          <p><strong>Phone:</strong> {a.phone || "—"} · <strong>Degree:</strong> {a.degree || "—"} · <strong>CGPA:</strong> {a.cgpa || "—"}</p>
                          <p><strong>GitHub:</strong> {a.github || "—"} · <strong>LinkedIn:</strong> {a.linkedin || "—"} · <strong>Portfolio:</strong> {a.portfolio || "—"}</p>
                          <p><strong>Experience:</strong> {a.experience || "—"}</p>
                          {a.coverLetter && <p><strong>Cover letter:</strong> {a.coverLetter}</p>}
                          <p className="type-meta" style={{ color: "#A3A3A3" }}>{a.applicationId}</p>
                        </div>
                        <div className="space-y-3">
                          <Field label="Update status">
                            <Select value={a.status} onChange={(e) => act(() => api.patch(`/internships/${a._id}/status`, { status: e.target.value }), "Status updated.")}>
                              {["Applied", "Reviewed", "Shortlisted", "Interviewing", "Selected", "Rejected", "Withdrawn"].map((s) => <option key={s}>{s}</option>)}
                            </Select>
                          </Field>
                          <Field label="Internal notes (admin only)">
                            <Textarea rows={2} value={notesDraft[a._id] ?? ""} onChange={(e) => setNotesDraft((d) => ({ ...d, [a._id]: e.target.value }))} placeholder="Notes for the team — never shown to applicants" />
                          </Field>
                          <button className="btn-primary" style={{ padding: "0.5rem 1.1rem" }} onClick={() => act(() => api.patch(`/internships/${a._id}/status`, { adminNotes: notesDraft[a._id] || "" }), "Notes saved.")}>
                            Save notes
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
            {filteredInternships.length === 0 && <tr><td colSpan={7} style={{ color: "#A3A3A3" }}>No applications match.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPricing = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[220px]"><SearchBar value={q} onChange={setQ} placeholder="Search name, company, email…" /></div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: 200 }} aria-label="Filter by status">
          <option value="">All statuses</option><option>Pending</option><option>Approved</option><option>Rejected</option>
        </Select>
      </div>
      <div className="card overflow-x-auto p-2">
        <table className="table-base min-w-[760px]">
          <thead><tr><th>Request</th><th>Company / Type</th><th>Budget</th><th>Status</th><th>Received</th><th>Actions</th></tr></thead>
          <tbody>
            {filteredPricing.map((r) => (
              <React.Fragment key={r._id}>
                <tr>
                  <td><strong>{r.name}</strong><br /><span style={{ color: "#A3A3A3" }}>{r.email} {r.phone ? `· ${r.phone}` : ""}</span></td>
                  <td>{r.company || "—"}<br /><span style={{ color: "#A3A3A3" }}>{r.projectType || r.source} · {r.city || ""}</span></td>
                  <td>{r.budget || "—"}</td>
                  <td><span className={`badge ${r.status === "Approved" ? "badge-brand" : ""}`}>{r.status}</span></td>
                  <td>{fmtDate(r.createdAt)}</td>
                  <td>
                    <button className="btn-ghost" style={{ padding: "0.35rem 0.8rem" }} onClick={() => { setDetailId(detailId === r._id ? null : r._id); setNotesDraft((d) => ({ ...d, [r._id]: r.adminNotes || "" })); }}>
                      {detailId === r._id ? "Close" : "Review"}
                    </button>
                  </td>
                </tr>
                {detailId === r._id && (
                  <tr>
                    <td colSpan={6} style={{ background: "#050505" }}>
                      <div className="grid gap-4 md:grid-cols-2 p-2 text-sm">
                        <div className="space-y-2" style={{ color: "#D4D4D4" }}>
                          <p><strong>Request ID:</strong> <span className="font-mono">{r.requestId}</span></p>
                          <p><strong>Business type:</strong> {r.businessType || "—"} · <strong>City:</strong> {r.city || "—"}</p>
                          <p><strong>Message:</strong> {r.message || r.description || "—"}</p>
                          {r.approvedClient && <p><strong>Linked client:</strong> {clientName(r.approvedClient)} (invitation already sent)</p>}
                          <Field label="Admin notes">
                            <Textarea rows={2} value={notesDraft[r._id] ?? ""} onChange={(e) => setNotesDraft((d) => ({ ...d, [r._id]: e.target.value }))} />
                          </Field>
                        </div>
                        <div className="space-y-3">
                          {r.status === "Pending" ? (
                            <>
                              <button className="btn-primary w-full" onClick={() => window.confirm("Approve this request? A client account will be created and a secure invitation emailed. No password is shown here.") && act(() => api.patch(`/pricing/${r._id}/approve`, { adminNotes: notesDraft[r._id] || "" }), "Approved — client invitation sent by email.")}>
                                <CheckCircle2 size={16} aria-hidden /> Approve &amp; create client account
                              </button>
                              <button className="btn-ghost w-full" onClick={() => window.confirm("Reject this request?") && act(() => api.patch(`/pricing/${r._id}/reject`, { adminNotes: notesDraft[r._id] || "" }), "Request rejected.")}>
                                <XCircle size={16} aria-hidden /> Reject
                              </button>
                            </>
                          ) : (
                            <p style={{ color: "#A3A3A3" }}>This request is {r.status}{r.decidedAt ? ` (${fmtDate(r.decidedAt)})` : ""}. Approving again is safe — it reuses the same client account.</p>
                          )}
                          {r.status !== "Pending" && (
                            <button className="btn-ghost w-full" onClick={() => act(async () => {
                              // Re-approving an approved request is idempotent and now carries the notes.
                              if (r.status === "Approved") await api.patch(`/pricing/${r._id}/approve`, { adminNotes: notesDraft[r._id] || "" });
                            }, "Notes saved.")}>
                              Save notes
                            </button>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
            {filteredPricing.length === 0 && <tr><td colSpan={6} style={{ color: "#A3A3A3" }}>No requests match.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="text-xs" style={{ color: "#A3A3A3" }}>Approving creates (or reuses) exactly one client account and emails a secure invitation — no password is ever shown here. Notes are saved together with the approve/reject decision.</p>
    </div>
  );

  const [clientEdits, setClientEdits] = useState({});
  const renderClients = () => (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[220px]"><SearchBar value={q} onChange={setQ} placeholder="Search clients…" /></div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ width: 200 }} aria-label="Filter by status">
          <option value="">All statuses</option><option>Active</option><option>Invited</option><option>Disabled</option>
        </Select>
      </div>
      <div className="card overflow-x-auto p-2">
        <table className="table-base min-w-[820px]">
          <thead><tr><th>Client</th><th>Company</th><th>Status</th><th>Projects</th><th>Edit &amp; save</th></tr></thead>
          <tbody>
            {filteredClients.map((c) => {
              const draft = clientEdits[c._id] || {};
              const val = (f) => (draft[f] !== undefined ? draft[f] : c[f] || "");
              const setDraft = (f, v) => setClientEdits((d) => ({ ...d, [c._id]: { ...(d[c._id] || {}), [f]: v, status: draft.status !== undefined ? draft.status : c.status } }));
              return (
                <tr key={c._id}>
                  <td><strong>{c.name}</strong><br /><span style={{ color: "#A3A3A3" }}>{c.email}</span><br /><span className="type-meta" style={{ color: "#A3A3A3", fontWeight: 500 }}>{c.clientId || ""}</span></td>
                  <td style={{ minWidth: 150 }}>
                    <TextInput value={val("company")} onChange={(e) => setDraft("company", e.target.value)} placeholder="Company" aria-label="Company" />
                    <TextInput value={val("phone")} onChange={(e) => setDraft("phone", e.target.value)} placeholder="Phone" aria-label="Phone" style={{ marginTop: 6 }} />
                  </td>
                  <td><span className="badge badge-brand">{c.status}</span></td>
                  <td>{projects.filter((p) => String(p.client?._id || p.client) === String(c._id)).length}</td>
                  <td style={{ minWidth: 220 }}>
                    <div className="flex gap-2">
                      <Select value={val("status")} onChange={(e) => setDraft("status", e.target.value)} aria-label="Status" style={{ width: 130 }}>
                        <option>Active</option><option>Invited</option><option>Disabled</option>
                      </Select>
                      <button className="btn-primary" style={{ padding: "0.45rem 0.9rem" }}
                        onClick={() => act(async () => {
                          await api.patch(`/clients/${c._id}`, { company: val("company"), phone: val("phone"), name: val("name") });
                          if (draft.status && draft.status !== c.status) await api.patch(`/clients/${c._id}/status`, { status: draft.status });
                        }, "Client saved.")}>
                        Save
                      </button>
                    </div>
                    {c.status === "Invited" && <p className="text-xs mt-1" style={{ color: "#A3A3A3" }}>Setting status to Invited re-emails the secure invitation link.</p>}
                  </td>
                </tr>
              );
            })}
            {filteredClients.length === 0 && <tr><td colSpan={5} style={{ color: "#A3A3A3" }}>No clients match.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );

  const [projForm, setProjForm] = useState({ client: "", name: "", projectType: "", status: "Planned", progress: 0, budget: "", paymentStatus: "Unpaid", startDate: "", expectedCompletion: "", milestonesText: "", deliverablesText: "" });
  const [projEdits, setProjEdits] = useState({});
  const parseLines = (text) => String(text || "").split("\n").map((s) => s.trim()).filter(Boolean).map((title) => ({ title }));

  const renderProjects = () => (
    <div className="space-y-6">
      <form
        className="card p-5 grid gap-3 md:grid-cols-3"
        onSubmit={(e) => {
          e.preventDefault();
          act(() => api.post("/projects", {
            client: projForm.client, name: projForm.name, projectType: projForm.projectType,
            status: projForm.status, progress: Number(projForm.progress || 0),
            budget: Number(projForm.budget || 0), paymentStatus: projForm.paymentStatus,
            startDate: projForm.startDate || undefined, expectedCompletion: projForm.expectedCompletion || undefined,
            milestones: parseLines(projForm.milestonesText), deliverables: parseLines(projForm.deliverablesText),
          }), "Project created — client notified.");
        }}
      >
        <Field label="Client *"><Select required value={projForm.client} onChange={(e) => setProjForm({ ...projForm, client: e.target.value })}><option value="">Select a client…</option>{clients.map((c) => <option key={c._id} value={c._id}>{c.name}{c.company ? ` (${c.company})` : ""}</option>)}</Select></Field>
        <Field label="Project name *"><TextInput required value={projForm.name} onChange={(e) => setProjForm({ ...projForm, name: e.target.value })} placeholder="e.g. POS rollout — Outlet 2" /></Field>
        <Field label="Type"><TextInput value={projForm.projectType} onChange={(e) => setProjForm({ ...projForm, projectType: e.target.value })} placeholder="Penny Perks POS" /></Field>
        <Field label="Status"><Select value={projForm.status} onChange={(e) => setProjForm({ ...projForm, status: e.target.value })}>{["Planned", "Active", "OnHold", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}</Select></Field>
        <Field label="Progress % (0–100)"><TextInput type="number" min="0" max="100" value={projForm.progress} onChange={(e) => setProjForm({ ...projForm, progress: e.target.value })} /></Field>
        <Field label="Budget (₹)"><TextInput type="number" min="0" value={projForm.budget} onChange={(e) => setProjForm({ ...projForm, budget: e.target.value })} placeholder="0" /></Field>
        <Field label="Payment status"><Select value={projForm.paymentStatus} onChange={(e) => setProjForm({ ...projForm, paymentStatus: e.target.value })}>{["NotApplicable", "Unpaid", "Partial", "Paid", "Overdue"].map((s) => <option key={s}>{s}</option>)}</Select></Field>
        <Field label="Start date"><TextInput type="date" value={projForm.startDate} onChange={(e) => setProjForm({ ...projForm, startDate: e.target.value })} /></Field>
        <Field label="Expected completion"><TextInput type="date" value={projForm.expectedCompletion} onChange={(e) => setProjForm({ ...projForm, expectedCompletion: e.target.value })} /></Field>
        <Field label="Milestones (one per line)"><Textarea rows={2} value={projForm.milestonesText} onChange={(e) => setProjForm({ ...projForm, milestonesText: e.target.value })} placeholder={"Install POS\nTrain staff"} /></Field>
        <Field label="Deliverables (one per line)"><Textarea rows={2} value={projForm.deliverablesText} onChange={(e) => setProjForm({ ...projForm, deliverablesText: e.target.value })} placeholder={"POS installed\nStaff trained"} /></Field>
        <div className="flex items-end"><button className="btn-primary w-full" type="submit">Create project</button></div>
      </form>

      <div className="card overflow-x-auto p-2">
        <table className="table-base min-w-[860px]">
          <thead><tr><th>Project</th><th>Client</th><th>Status / Progress</th><th>Payment</th><th>Update &amp; save</th></tr></thead>
          <tbody>
            {projects.map((p) => {
              const draft = projEdits[p._id] || {};
              const val = (f, fallback) => (draft[f] !== undefined ? draft[f] : fallback);
              const setDraft = (f, v) => setProjEdits((d) => ({ ...d, [p._id]: { ...(d[p._id] || {}), [f]: v } }));
              return (
                <tr key={p._id}>
                  <td><strong>{p.name}</strong><br /><span style={{ color: "#A3A3A3" }}>{p.projectType || ""} · due {fmtDate(p.expectedCompletion)}</span></td>
                  <td>{clientName(p.client)}</td>
                  <td>
                    <span className="badge badge-brand">{p.status}</span>
                    <div className="progress-track mt-2" style={{ width: 140 }}><div className="progress-bar" style={{ width: `${p.progress || 0}%` }} /></div>
                    <span className="type-meta">{p.progress || 0}%</span>
                  </td>
                  <td>{p.paymentStatus}<br /><span style={{ color: "#A3A3A3" }}>{money(p.amountPaid)} paid of {money(p.budget)}</span></td>
                  <td style={{ minWidth: 300 }}>
                    <div className="grid grid-cols-3 gap-2">
                      <Select value={val("status", p.status)} onChange={(e) => setDraft("status", e.target.value)} aria-label="Status">{["Planned", "Active", "OnHold", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}</Select>
                      <TextInput type="number" min="0" max="100" value={val("progress", p.progress || 0)} onChange={(e) => setDraft("progress", e.target.value)} aria-label="Progress percent" />
                      <Select value={val("paymentStatus", p.paymentStatus)} onChange={(e) => setDraft("paymentStatus", e.target.value)} aria-label="Payment status">{["NotApplicable", "Unpaid", "Partial", "Paid", "Overdue"].map((s) => <option key={s}>{s}</option>)}</Select>
                      <TextInput type="number" min="0" placeholder="Paid ₹" value={val("amountPaid", p.amountPaid || 0)} onChange={(e) => setDraft("amountPaid", e.target.value)} aria-label="Amount paid" />
                      <TextInput type="number" min="0" placeholder="Budget ₹" value={val("budget", p.budget || 0)} onChange={(e) => setDraft("budget", e.target.value)} aria-label="Budget" />
                      <button className="btn-primary" style={{ padding: "0.45rem 0.7rem" }}
                        onClick={() => act(() => api.patch(`/projects/${p._id}`, {
                          status: val("status", p.status), progress: Number(val("progress", p.progress || 0)),
                          paymentStatus: val("paymentStatus", p.paymentStatus),
                          amountPaid: Number(val("amountPaid", p.amountPaid || 0)), budget: Number(val("budget", p.budget || 0)),
                        }), "Project updated — client notified.")}>
                        Save
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {projects.length === 0 && <tr><td colSpan={5} style={{ color: "#A3A3A3" }}>No projects yet. Approve a pricing request, then create one above.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="card p-2">
      <div className="flex items-center justify-between p-3">
        <h3 className="type-card-title">Notification center</h3>
        <button className="btn-ghost" style={{ padding: "0.4rem 0.9rem" }} onClick={() => act(() => api.patch("/notifications/read-all"), "All marked read.")}>Mark all read</button>
      </div>
      <ul className="divide-y" style={{ borderColor: "#303030" }}>
        {notifications.map((n) => (
          <li key={n._id} className="flex items-start justify-between gap-3 p-3" style={{ borderTop: "1px solid #080808", opacity: n.isRead ? 0.65 : 1 }}>
            <div>
              <p className="font-semibold">{n.title}</p>
              <p className="text-sm" style={{ color: "#A3A3A3" }}>{n.message} · {fmtDate(n.createdAt)}</p>
            </div>
            {!n.isRead && (
              <button className="btn-ghost shrink-0" style={{ padding: "0.3rem 0.7rem" }} onClick={() => act(() => api.patch(`/notifications/${n._id}/read`))}>Mark read</button>
            )}
          </li>
        ))}
        {notifications.length === 0 && <li className="p-4" style={{ color: "#A3A3A3" }}>No notifications yet.</li>}
      </ul>
    </div>
  );

  const [teamForm, setTeamForm] = useState({ name: "", designation: "", category: "Team", bio: "", photoUrl: "", linkedinUrl: "", isPublished: false });
  const [jobForm, setJobForm] = useState({ title: "", department: "", type: "Internship", location: "Tamil Nadu", description: "", requirements: "", isPublished: false });
  const [postForm, setPostForm] = useState({ slug: "", title: "", type: "News", excerpt: "", body: "", coverImageUrl: "", authorName: "Penny Perks", status: "Draft" });

  const renderContent = () => (
    <div className="space-y-6">
      <p className="text-sm" style={{ color: "#A3A3A3" }}>
        This CMS manages the team page, careers listings and news/blog. Items are drafts until you publish them.
        Team profiles should only be published with each person&apos;s consent (real name, role, photo and LinkedIn).
      </p>

      <form className="card p-5 grid gap-3 md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); act(() => api.post("/content/admin/team", teamForm), "Team member saved."); }}>
        <h3 className="type-card-title md:col-span-3">Add team member</h3>
        <Field label="Name *"><TextInput required value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })} /></Field>
        <Field label="Designation *"><TextInput required value={teamForm.designation} onChange={(e) => setTeamForm({ ...teamForm, designation: e.target.value })} placeholder="Founder & CEO, CTO…" /></Field>
        <Field label="Category"><Select value={teamForm.category} onChange={(e) => setTeamForm({ ...teamForm, category: e.target.value })}><option>Leadership</option><option>Team</option></Select></Field>
        <Field label="Photo URL"><TextInput value={teamForm.photoUrl} onChange={(e) => setTeamForm({ ...teamForm, photoUrl: e.target.value })} placeholder="https://…" /></Field>
        <Field label="LinkedIn URL"><TextInput value={teamForm.linkedinUrl} onChange={(e) => setTeamForm({ ...teamForm, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/…" /></Field>
        <Field label="Published?"><Select value={String(teamForm.isPublished)} onChange={(e) => setTeamForm({ ...teamForm, isPublished: e.target.value === "true" })}><option value="false">Draft</option><option value="true">Published</option></Select></Field>
        <div className="md:col-span-3"><Field label="Two-line bio"><Textarea rows={2} value={teamForm.bio} onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })} /></Field></div>
        <button className="btn-primary md:col-span-3" type="submit">Save team member</button>
      </form>
      <div className="card p-2 overflow-x-auto">
        <table className="table-base min-w-[560px]"><thead><tr><th>Name</th><th>Role</th><th>State</th><th /></tr></thead>
          <tbody>{team.map((m) => (
            <tr key={m._id}><td>{m.name}</td><td>{m.designation}</td><td>{m.isPublished ? "Published" : "Draft"}</td>
              <td><button className="btn-ghost" style={{ padding: "0.3rem 0.7rem", color: "#D4D4D4" }} onClick={() => window.confirm("Delete this team member?") && act(() => api.delete(`/content/admin/team/${m._id}`), "Deleted.")}><Trash2 size={14} aria-hidden /></button></td></tr>
          ))}{team.length === 0 && <tr><td colSpan={4} style={{ color: "#A3A3A3" }}>No team members yet.</td></tr>}</tbody></table>
      </div>

      <form className="card p-5 grid gap-3 md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); act(() => api.post("/content/admin/jobs", jobForm), "Job opening saved."); }}>
        <h3 className="type-card-title md:col-span-3">Add job opening</h3>
        <Field label="Title *"><TextInput required value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })} /></Field>
        <Field label="Department"><TextInput value={jobForm.department} onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })} /></Field>
        <Field label="Type"><TextInput value={jobForm.type} onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })} /></Field>
        <Field label="Location"><TextInput value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })} /></Field>
        <Field label="Published?"><Select value={String(jobForm.isPublished)} onChange={(e) => setJobForm({ ...jobForm, isPublished: e.target.value === "true" })}><option value="false">Draft</option><option value="true">Published</option></Select></Field>
        <div className="md:col-span-3"><Field label="Description"><Textarea rows={2} value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} /></Field></div>
        <button className="btn-primary md:col-span-3" type="submit">Save job opening</button>
      </form>
      <div className="card p-2 overflow-x-auto">
        <table className="table-base min-w-[560px]"><thead><tr><th>Title</th><th>State</th><th /></tr></thead>
          <tbody>{jobs.map((j) => (
            <tr key={j._id}><td>{j.title}</td><td>{j.isPublished ? "Published" : "Draft"}</td>
              <td><button className="btn-ghost" style={{ padding: "0.3rem 0.7rem", color: "#D4D4D4" }} onClick={() => window.confirm("Delete this job opening?") && act(() => api.delete(`/content/admin/jobs/${j._id}`), "Deleted.")}><Trash2 size={14} aria-hidden /></button></td></tr>
          ))}{jobs.length === 0 && <tr><td colSpan={3} style={{ color: "#A3A3A3" }}>No job openings yet.</td></tr>}</tbody></table>
      </div>

      <form className="card p-5 grid gap-3 md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); act(() => api.post("/content/admin/posts", postForm), "Post saved."); }}>
        <h3 className="type-card-title md:col-span-3">Add news / blog post</h3>
        <Field label="Title *"><TextInput required value={postForm.title} onChange={(e) => setPostForm({ ...postForm, title: e.target.value })} /></Field>
        <Field label="Slug *"><TextInput required value={postForm.slug} onChange={(e) => setPostForm({ ...postForm, slug: e.target.value })} placeholder="my-post-slug" /></Field>
        <Field label="Status"><Select value={postForm.status} onChange={(e) => setPostForm({ ...postForm, status: e.target.value })}><option>Draft</option><option>Published</option></Select></Field>
        <Field label="Type"><Select value={postForm.type} onChange={(e) => setPostForm({ ...postForm, type: e.target.value })}><option>News</option><option>Blog</option></Select></Field>
        <Field label="Cover image URL"><TextInput value={postForm.coverImageUrl} onChange={(e) => setPostForm({ ...postForm, coverImageUrl: e.target.value })} placeholder="https://…" /></Field>
        <Field label="Author"><TextInput value={postForm.authorName} onChange={(e) => setPostForm({ ...postForm, authorName: e.target.value })} /></Field>
        <div className="md:col-span-3"><Field label="Excerpt"><Textarea rows={2} value={postForm.excerpt} onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })} /></Field></div>
        <div className="md:col-span-3"><Field label="Body (plain text)"><Textarea rows={5} value={postForm.body} onChange={(e) => setPostForm({ ...postForm, body: e.target.value })} /></Field></div>
        <button className="btn-primary md:col-span-3" type="submit">Save post</button>
      </form>
      <div className="card p-2 overflow-x-auto">
        <table className="table-base min-w-[560px]"><thead><tr><th>Post</th><th>Type</th><th>State</th><th /></tr></thead>
          <tbody>{posts.map((p) => (
            <tr key={p._id}><td>{p.title}</td><td>{p.type}</td><td>{p.status}</td>
              <td><button className="btn-ghost" style={{ padding: "0.3rem 0.7rem", color: "#D4D4D4" }} onClick={() => window.confirm("Delete this post?") && act(() => api.delete(`/content/admin/posts/${p._id}`), "Deleted.")}><Trash2 size={14} aria-hidden /></button></td></tr>
          ))}{posts.length === 0 && <tr><td colSpan={4} style={{ color: "#A3A3A3" }}>No posts yet.</td></tr>}</tbody></table>
      </div>
    </div>
  );

  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [pwMsg, setPwMsg] = useState("");
  const renderSettings = () => (
    <div className="grid gap-5 md:grid-cols-2">
      <form className="card p-6 space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        setError(""); setPwMsg("");
        try {
          await api.post("/auth/change-password", pw);
          setPwMsg("Password changed.");
          setPw({ currentPassword: "", newPassword: "" });
        } catch (err) { setError(apiErrorMessage(err, "Could not change password.")); }
      }}>
        <h3 className="type-card-title">Change your password</h3>
        <Field label="Current password"><TextInput type="password" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} autoComplete="current-password" /></Field>
        <Field label="New password (min. 8 characters)"><TextInput type="password" required value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} autoComplete="new-password" /></Field>
        <button className="btn-primary" type="submit">Change password</button>
      </form>
      <div className="card p-6">
        <h3 className="type-card-title">Your account</h3>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: "#A3A3A3" }}>
          Signed in as <strong style={{ color: "#F5F5F2" }}>{user?.account?.email}</strong> ({user?.role}).
          Sensitive admin actions (approvals, status changes, deletions) are recorded in the server audit log.
        </p>
        <p className="mt-3 text-sm" style={{ color: "#A3A3A3" }}>
          Server configuration (database, JWT secret, email) is managed through <span className="font-mono">server/.env</span> — see <span className="font-mono">server/.env.example</span>.
        </p>
      </div>
    </div>
  );

  const renderTab = () => {
    switch (tab) {
      case "internships": return renderInternships();
      case "pricing": return renderPricing();
      case "clients": return renderClients();
      case "projects": return renderProjects();
      case "notifications": return renderNotifications();
      case "content": return renderContent();
      case "settings": return renderSettings();
      default: return renderOverview();
    }
  };

  const switchTab = (id) => { setTab(id); setQ(""); setStatusFilter(""); setDetailId(null); };

  return (
    <div className="min-h-screen" style={{ background: "var(--grad-midnight)", backgroundColor: "#050505", color: "#F5F5F2" }}>
      <Seo title="Admin dashboard" />
      <div className="flex">
        <aside className="hidden lg:flex w-64 shrink-0 flex-col min-h-screen sticky top-0 p-4" style={{ borderRight: "1px solid #303030", background: "#050505" }} aria-label="Admin navigation">
          <Link to="/" className="font-display text-xl font-bold px-2 py-2 inline-flex items-center gap-2.5"><img src="/images/logo-pp.png" alt="" width={35} height={32} loading="lazy" decoding="async" style={{ height: 32, width: "auto", display: "block" }} />Penny<span style={{ color: "#D4D4D4" }}> Perks</span></Link>
          <p className="type-meta px-2 mb-4 uppercase" style={{ color: "#A3A3A3" }}>ADMIN PORTAL</p>
          <nav className="space-y-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => switchTab(id)} aria-current={tab === id ? "page" : undefined}
                className="relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold overflow-hidden"
                style={tab === id ? { color: "#050505" } : { color: "#D4D4D4" }}>
                {tab === id && (
                  <motion.span
                    layoutId="admin-active-tab"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: "linear-gradient(110deg, #FFFFFF 0%, #D4D4D4 55%, #A3A3A3 100%)" }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative flex items-center gap-3"><Icon size={17} aria-hidden /> {label}</span>
                {id === "notifications" && unread > 0 && (
                  <span className="type-numeric ml-auto rounded-full px-2 py-0.5 text-xs" style={{ background: "#050505", color: "#D4D4D4" }}>{unread}</span>
                )}
                {id === "pricing" && (stats?.pendingPricingRequests || 0) > 0 && (
                  <span className="type-numeric ml-auto rounded-full px-2 py-0.5 text-xs" style={{ background: "#050505", color: "#D4D4D4" }}>{stats.pendingPricingRequests}</span>
                )}
              </button>
            ))}
          </nav>
          <button onClick={onLogout} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold" style={{ color: "#D4D4D4" }}>
            <LogOut size={17} aria-hidden /> Logout
          </button>
        </aside>

        <main className="flex-1 min-w-0 px-4 py-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h1 className="type-section">{TABS.find((t) => t.id === tab)?.label}</h1>
              <p className="text-sm mt-1" style={{ color: "#A3A3A3" }}>Welcome, {user?.account?.name || "Admin"} · {user?.account?.email}</p>
            </div>
            <div className="flex gap-2">
              <Link to="/" className="btn-ghost" style={{ padding: "0.5rem 1rem" }}>View website</Link>
              <button onClick={onLogout} className="lg:hidden btn-ghost" style={{ padding: "0.5rem 1rem", color: "#D4D4D4" }}>Logout</button>
            </div>
          </div>

          {/* Mobile tab bar */}
          <nav className="lg:hidden flex gap-2 overflow-x-auto pb-4" aria-label="Admin sections">
            {TABS.map(({ id, label }) => (
              <button key={id} onClick={() => switchTab(id)} className="btn-ghost shrink-0" style={tab === id ? { background: "linear-gradient(110deg, #FFFFFF 0%, #D4D4D4 55%, #A3A3A3 100%)", color: "#050505", borderColor: "#D4D4D4", padding: "0.45rem 0.9rem" } : { padding: "0.45rem 0.9rem" }}>
                {label}
              </button>
            ))}
          </nav>

          <FormStatus error={error} />
          {notice && <p role="status" className="rounded-xl px-4 py-3 text-sm mb-4" style={{ border: "1px solid #737373", color: "#D4D4D4", background: "#080808" }}>{notice}</p>}
          {pwMsg && <p role="status" className="rounded-xl px-4 py-3 text-sm mb-4" style={{ border: "1px solid #737373", color: "#D4D4D4", background: "#080808" }}>{pwMsg}</p>}

          {loading ? (
            <div className="space-y-4" aria-label="Loading workspace">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[0, 1, 2, 3].map((i) => <Skeleton key={i} style={{ height: 110 }} />)}
              </div>
              <Skeleton style={{ height: 260 }} />
            </div>
          ) : renderTab()}
        </main>
      </div>
    </div>
  );
}
