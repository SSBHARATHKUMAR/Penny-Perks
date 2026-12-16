import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import { Field, FormStatus, TextInput } from "../components/forms";
import { apiErrorMessage } from "../lib/validate";
import { Seo } from "../components/ui";

/** Handles client invitation links and password-reset links (hashed one-time tokens). */
export default function SetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const urlToken = params.get("token") || "";
  const type = params.get("type") || "client";

  const [token, setToken] = useState(urlToken);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (!token.trim()) return setError("Paste the token from your email link, or open the full link from your email.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    try {
      await api.post("/auth/set-password", { token: token.trim(), newPassword: password, accountType: type });
      setDone(true);
    } catch (err) {
      setBusy(false);
      setError(apiErrorMessage(err, "This link is invalid or expired. Please request a new one."));
    }
  };

  return (
    <main className="spotlight min-h-screen px-5 pt-32 pb-20">
      <Seo title="Set your password" />
      <div className="mx-auto max-w-md">
        <p className="eyebrow text-center">Penny Perks</p>
        <h1 className="font-display text-4xl font-black text-center mt-3">Set your password</h1>
        <p className="text-center mt-3 text-sm" style={{ color: "#C4A094" }}>
          For client invitations and password resets.
        </p>

        {done ? (
          <div className="card mt-8 p-8 text-center" role="status">
            <p className="font-display text-2xl font-bold">Password set ✓</p>
            <p className="mt-3 text-sm" style={{ color: "#C4A094" }}>You can now sign in with your new password.</p>
            <button
              className="btn-primary mt-6"
              onClick={() => navigate(type === "admin" ? "/admin/login" : "/client/login")}
            >
              Go to login
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="card mt-8 space-y-4 p-6 md:p-8">
            <Field label="Token from your email link" hint={urlToken ? "Detected from your link — you only need a new password." : "Open the link in your invitation/reset email, or paste its token here."}>
              <TextInput
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="One-time token"
                autoComplete="off"
              />
            </Field>
            <Field label="New password (min. 8 characters)">
              <TextInput type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
            </Field>
            <Field label="Confirm new password">
              <TextInput type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required />
            </Field>
            <FormStatus error={error} />
            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {busy && <span className="btn-spinner" aria-hidden="true" />}
              {busy ? "Setting password…" : "Set password"}
            </button>
            <p className="text-center text-sm" style={{ color: "#C4A094" }}>
              Link expired?{" "}
              <Link to={`/forgot-password?type=${type}`} className="font-semibold hover:text-[#C58B83]">Request a new reset link</Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
