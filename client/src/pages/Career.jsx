import { Navigate } from "react-router-dom";

/** Legacy route kept working: /career now lives at /careers. */
export default function Career() {
  return <Navigate to="/careers" replace />;
}
