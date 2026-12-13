import axios from "axios";

// Central API configuration. In development an unset VITE_API_URL uses the
// Vite dev proxy (/api -> http://127.0.0.1:5000); in production set
// VITE_API_URL to the deployed API base (see client/.env.example).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  withCredentials: true, // httpOnly auth cookie set by the server
  timeout: 30000,
});

// The server also returns the JWT on login; keeping it only in memory
// (never localStorage) lets cross-origin deployments work while the
// httpOnly cookie remains the primary credential on same-site deploys.
let memoryToken = null;
export const setMemoryToken = (token) => {
  memoryToken = token || null;
};

api.interceptors.request.use((config) => {
  if (memoryToken) config.headers.Authorization = `Bearer ${memoryToken}`;
  return config;
});

api.interceptors.response.use((res) => {
  if (res?.data?.token) memoryToken = res.data.token;
  return res;
});

export default api;
