import { motion, AnimatePresence } from "framer-motion";

export function Field({ label, error, children, hint }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
      {hint && !error && <p className="text-xs mt-1" style={{ color: "#A6A29A" }}>{hint}</p>}
      {error && <p className="field-error" role="alert">{error}</p>}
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
          style={{ border: "1px solid #8A3E35", color: "#E0C994", background: "#080808" }}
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
          style={{ border: "1px solid #6F8A5B", color: "#D6B77D", background: "#171717" }}
        >
          {success}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
