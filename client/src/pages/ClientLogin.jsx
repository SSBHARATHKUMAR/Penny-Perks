import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Field, FormStatus, TextInput } from "../components/forms";
import { isEmail, apiErrorMessage } from "../lib/validate";
import { Seo } from "../components/ui";
import { COMPANY } from "../lib/content";

export default function ClientLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (!isEmail(form.email)) return setError("Please enter a valid email address.");
    if (!form.password) return setError("Please enter your password.");
    setBusy(true);
    try {
      await login("/auth/client/login", form, "client");
      navigate(location.state?.from || "/client/dashboard", { replace: true });
    } catch (err) {
      setBusy(false);
      setError(apiErrorMessage(err, "Login failed. Check your credentials and try again."));
    }
  };

  return (
    <main className="spotlight min-h-screen px-5 pt-32 pb-20">
      <Seo title="Client login" />
      <div className="mx-auto max-w-md">
        <p className="eyebrow text-center">Penny Perks</p>
        <h1 className="font-display text-4xl font-black text-center mt-3">Client login</h1>
        <p className="text-center mt-3 text-sm" style={{ color: "#C4A094" }}>
          Track your projects, milestones and payments.
        </p>
        <form onSubmit={submit} noValidate className="card mt-8 space-y-4 p-6 md:p-8">
          <Field label="Email">
            <TextInput
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@yourbusiness.in"
              autoComplete="username"
              required
            />
          </Field>
          <Field label="Password">
            <TextInput
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Your password"
              autoComplete="current-password"
              required
            />
          </Field>
          <FormStatus error={error} />
          <button type="submit" className="btn-primary w-full" disabled={busy}>
            {busy && <span className="btn-spinner" aria-hidden="true" />}
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <div className="flex items-center justify-between text-sm" style={{ color: "#C4A094" }}>
            <Link to="/forgot-password?type=client" className="font-semibold hover:text-[#C58B83]">Forgot password?</Link>
            <Link to="/client/set-password" className="font-semibold hover:text-[#C58B83]">Have an invitation link?</Link>
          </div>
        </form>
        <div className="card mt-5 p-5 text-sm leading-relaxed" style={{ color: "#C4A094" }}>
          <strong style={{ color: "#F7F0E8" }}>New client?</strong> When your pricing request is approved,
          we email a secure invitation link to set your password — no password is sent in plain text.
          Questions: <a className="font-semibold hover:text-[#C58B83]" href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a>
        </div>
        <p className="text-center mt-6 text-sm">
          <Link to="/" className="hover:text-[#C58B83]" style={{ color: "#C4A094" }}>← Back to pennyperks.in</Link>
        </p>
      </div>
    </main>
  );
}
