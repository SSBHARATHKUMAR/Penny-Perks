import { cloneElement, isValidElement, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Form field wrapper: associates the visible label with the control,
 * and links validation errors / hints via aria-describedby + aria-invalid.
 */
export function Field({ label, error, children, hint, htmlFor }) {
  const autoId = useId();
  const control = isValidElement(children) && typeof children.type !== "string" ? children : null;
  const controlId = htmlFor || control?.props?.id || autoId;
  const errorId = `${controlId}-error`;
  const hintId = `${controlId}-hint`;
  const describedBy =
    [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(" ") || undefined;
  const controlEl = control
    ? cloneElement(control, {
        id: controlId,
        "aria-invalid": error ? true : control.props["aria-invalid"],
        "aria-describedby":
          [control.props["aria-describedby"], describedBy].filter(Boolean).join(" ") || undefined,
      })
    : children;
  return (
    <div className="field">
      <label className="field-label" htmlFor={controlId}>{label}</label>
      {controlEl}
      {hint && !error && <p id={hintId} className="text-xs mt-1" style={{ color: "#A3A3A3" }}>{hint}</p>}
      {error && <p id={errorId} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

export function TextInput(props) {
  return <input {...props} className={`field-input ${props.className || ""}`} />;
}

export function Select(props) {
  return (
    <select {...props} className={`field-select ${props.className || ""}`}>
      {props.children}
    </select>
  );
}

export function Textarea(props) {
  return <textarea {...props} className={`field-textarea ${props.className || ""}`} rows={props.rows || 4} />;
}

export function FormStatus({ error, success }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {error ? (
        <motion.p
          key="error"
          role="alert"
          initial={{ opacity: 0, y: -6, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl px-4 py-3 text-sm"
          style={{ border: "1px solid #D4D4D4", color: "#D4D4D4", background: "#050505" }}
        >
          {error}
        </motion.p>
      ) : success ? (
        <motion.p
          key="success"
          role="status"
          initial={{ opacity: 0, y: -6, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl px-4 py-3 text-sm"
          style={{ border: "1px solid #737373", color: "#D4D4D4", background: "#080808" }}
        >
          <span className="inline-flex items-center gap-2">
            <svg className="form-check" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2.5 8.5l3.5 3.5 7-8" fill="none" stroke="#D4D4D4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
            </svg>
            {success}
          </span>
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
