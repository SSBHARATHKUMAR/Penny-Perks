
export function Field({ label, error, children, hint }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
      {hint && !error && <p className="text-xs mt-1" style={{ color: "#A3A09A" }}>{hint}</p>}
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
  if (error)
    return (
      <p role="alert" className="rounded-xl px-4 py-3 text-sm" style={{ border: "1px solid #7a2e22", color: "#ffb4a2", background: "#2a140f" }}>
        {error}
      </p>
    );
  if (success)
    return (
      <p role="status" className="rounded-xl px-4 py-3 text-sm" style={{ border: "1px solid #2e5a3a", color: "#a7e8bc", background: "#0f2417" }}>
        {success}
      </p>
    );
  return null;
}
