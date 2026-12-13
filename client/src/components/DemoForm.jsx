import { useState } from "react";
import api from "../services/api";
import { Field, TextInput, Select, Textarea, FormStatus } from "./forms";
import { isEmail, isNonEmpty, apiErrorMessage } from "../lib/validate";
import { AnimatedCheck } from "../motion/primitives";
import { motion } from "framer-motion";

/**
 * Book-a-demo / pricing / early-access form.
 * Posts to the existing pricing-request workflow (POST /api/pricing).
 * variant: "demo" | "pricing" | "lms"
 */
export default function DemoForm({ variant = "demo", fixedProjectType }) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    businessType: "",
    phone: "",
    email: "",
    city: "",
    projectType: fixedProjectType || "",
    budget: "",
    message: "",
    books: "",
    students: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [apiError, setApiError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!isNonEmpty(form.name)) e.name = "Name is required";
    if (!isEmail(form.email)) e.email = "A valid email is required";
    if (variant === "demo" && !isNonEmpty(form.phone)) e.phone = "Phone is required so we can schedule your demo";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === "sending") return;
    setApiError("");
    if (!validate()) return;
    setStatus("sending");
    try {
      const source = variant === "lms" ? "lms-early-access" : variant === "demo" ? "demo" : "pricing";
      const description =
        variant === "lms"
          ? `LMS early access — institution: ${form.company || "—"}, approx. books: ${form.books || "—"}, approx. students: ${form.students || "—"}. ${form.message}`
          : form.message;
      await api.post("/pricing", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        businessType: form.businessType,
        city: form.city,
        projectType:
          variant === "lms" ? "Penny Perks LMS — early access" : form.projectType || fixedProjectType || "Penny Perks POS demo",
        budget: form.budget,
        description,
        message: form.message,
        source,
      });
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setApiError(apiErrorMessage(err, "Could not send your request. Please try again."));
    }
  };

  if (status === "sent") {
    return (
      <motion.div
        className="card p-8 text-center"
        role="status"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatedCheck />
        <p className="font-display text-2xl font-bold mt-4">Thank you — request received.</p>
        <p className="mt-3 text-sm" style={{ color: "#8996A8" }}>
          Our team will review it and get back to you. A confirmation email is on its way to {form.email}.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card space-y-4 p-6 md:p-8" aria-label="Request form">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name *" error={errors.name}>
          <TextInput value={form.name} onChange={set("name")} placeholder="Full name" autoComplete="name" required />
        </Field>
        <Field label={variant === "lms" ? "Institution name" : "Business name"}>
          <TextInput value={form.company} onChange={set("company")} placeholder={variant === "lms" ? "School / college name" : "Restaurant or company name"} autoComplete="organization" />
        </Field>
        <Field label="Email *" error={errors.email}>
          <TextInput type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" required />
        </Field>
        <Field label={variant === "demo" ? "Phone *" : "Phone"} error={errors.phone}>
          <TextInput type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 …" autoComplete="tel" inputMode="tel" />
        </Field>
        {variant !== "lms" && (
          <>
            <Field label="Business type">
              <Select value={form.businessType} onChange={set("businessType")}>
                <option value="">Select…</option>
                <option>Restaurant</option>
                <option>Café</option>
                <option>School</option>
                <option>College</option>
                <option>Other</option>
              </Select>
            </Field>
            <Field label="City">
              <TextInput value={form.city} onChange={set("city")} placeholder="City, Tamil Nadu" autoComplete="address-level2" />
            </Field>
          </>
        )}
        {variant === "pricing" && (
          <>
            <Field label="What are you looking for?">
              <Select value={form.projectType} onChange={set("projectType")}>
                <option value="">Select…</option>
                <option>Penny Perks POS</option>
                <option>Penny Perks LMS (early access)</option>
                <option>Web platform</option>
                <option>Court display board system</option>
                <option>Custom business software</option>
              </Select>
            </Field>
            <Field label="Budget range (optional)">
              <TextInput value={form.budget} onChange={set("budget")} placeholder="e.g. ₹25,000 – ₹50,000 / year" />
            </Field>
          </>
        )}
        {variant === "lms" && (
          <>
            <Field label="Approx. number of books">
              <TextInput value={form.books} onChange={set("books")} inputMode="numeric" placeholder="e.g. 10,000" />
            </Field>
            <Field label="Approx. number of students">
              <TextInput value={form.students} onChange={set("students")} inputMode="numeric" placeholder="e.g. 2,000" />
            </Field>
          </>
        )}
      </div>
      <Field label="Message">
        <Textarea value={form.message} onChange={set("message")} placeholder={variant === "lms" ? "Tell us about your library…" : "Tell us about your requirement…"} />
      </Field>
      <FormStatus error={errors.form || apiError} />
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" && <span className="btn-spinner" aria-hidden="true" />}
        {status === "sending" ? "Sending…" : variant === "lms" ? "Join the early access list" : "Book a free demo"}
      </button>
    </form>
  );
}
