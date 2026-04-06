import axios from "axios";

const api = axios.create({
  baseURL:         import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,   // CRITICAL: sends HTTP-only cookies on every request
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;
    const url    = error.config?.url || "";

    // Only fire auth:expired for protected routes — not for login/register failures
    if (status === 401 && !url.includes("/auth/login") && !url.includes("/auth/register")) {
      window.dispatchEvent(new Event("auth:expired"));
    }

    return Promise.reject(error);
  }
);

export default api;
