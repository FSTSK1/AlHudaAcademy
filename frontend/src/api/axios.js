import axios from "axios";

// baseURL is "/api" so all requests go through the Vite dev proxy
// Vite proxy forwards  /api  →  http://localhost:5000/api
// This makes the browser treat requests as same-origin → cookies work automatically
// In production: set VITE_API_URL in frontend/.env to your real backend URL
const api = axios.create({
  baseURL:         import.meta.env.VITE_API_URL || "/api",
  withCredentials: true, // send cookies with every request
 
});

// Global 401 handler — fires when session expires on a protected route
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;
    const url    = error.config?.url || "";

    // Don't treat 401 on auth routes as "session expired"
    const isAuthRoute = ["/auth/login", "/auth/register", "/auth/forgot-password",
                         "/auth/verify-otp", "/auth/reset-password"].some((r) => url.includes(r));

    if (status === 401 && !isAuthRoute) {
      window.dispatchEvent(new Event("auth:expired"));
    }

    return Promise.reject(error);
  }
);

export default api;
