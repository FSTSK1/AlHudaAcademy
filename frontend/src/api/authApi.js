import api from "./axios";

export const loginUser    = (data) => api.post("/auth/login",    data);
export const registerUser = (data) => api.post("/auth/register", data);
export const logoutUser   = ()     => api.post("/auth/logout");
export const getMe        = ()     => api.get("/auth/me");

// ── Forgot Password OTP flow ────────────────────────────────
export const forgotPassword = (data) => api.post("/auth/forgot-password", data);
export const verifyOtp      = (data) => api.post("/auth/verify-otp",      data);
export const resetPassword  = (data) => api.post("/auth/reset-password",  data);
