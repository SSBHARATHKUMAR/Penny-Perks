import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api, { setMemoryToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { role, account }
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const { data } = await api.get("/auth/me");
      const account = data.admin || data.client || null;
      setUser(account ? { role: data.role, account } : null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(async (path, payload, role) => {
    const { data } = await api.post(path, payload);
    const account = data.admin || data.client || null;
    if (data.token) setMemoryToken(data.token);
    setUser(account ? { role, account } : null);
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      /* cookie cleared server-side on best effort */
    }
    setMemoryToken(null);
    setUser(null);
  }, []);

  const value = { user, loading, login, logout, refresh, setUser };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
