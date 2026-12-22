import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center" style={{ background: "#050505" }}>
        <p className="text-sm" style={{ color: "#A3A3A3" }}>Checking your session…</p>
      </main>
    );
  }
  if (!user) {
    const loginPath = role === "admin" ? "/admin/login" : "/client/login";
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />;
  }
  if (role && user.role !== role) {
    return <Navigate to={user.role === "admin" ? "/admin/dashboard" : "/client/dashboard"} replace />;
  }
  return children;
}
