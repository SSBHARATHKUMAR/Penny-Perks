import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";
import { Field, FormStatus, TextInput } from "../components/forms";
import { isEmail, apiErrorMessage } from "../lib/validate";
import { Seo } from "../components/ui";

export default function ForgotPassword() {
  const [params] = useSearchParams();
  const type = params.get("type") === "admin" ? "admin" : "client";
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (!isEmail(email)) return setError("Please enter a valid email address.");
    setBusy(true);
    try {
      await api.post("/auth/forgot-password", { email, accountType: type });
      setSent(true);
    } catch (err) {
      setBusy(false);
      setError(apiErrorMessage(err, "Could not process that just now. Please try again."));
    }
  };

  return (
    <main className="spotlight min-h-screen px-5 pt-32 pb-20">
      <Seo title="Forgot password" />
      <div className="mx-auto max-w-md">
        <p className="eyebrow text-center">Penny Perks</p>
        <h1 className="font-display text-4xl font-black text-center mt-3">Reset password</h1>
        {sent ? (
          <div className="card mt-8 p-8 text-center" role="status">
            <p className="font-display text-xl font-bold">Check your email</p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "#C4A094" }}>
              If an account exists for that email, a secure reset link (valid for 1 hour) is on its way.
            </p>
            <Link to={type === "admin" ? "/admin/login" : "/client/login"} className="btn-ghost mt-6 inline-flex">Back to login</Link>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="card mt-8 space-y-4 p-6 md:p-8">
            <Field label="Account email">
              <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
            </Field>
            <FormStatus error={error} />
            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {busy && <span className="btn-spinner" aria-hidden="true" />}
              {busy ? "Sending…" : "Email me a reset link"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
