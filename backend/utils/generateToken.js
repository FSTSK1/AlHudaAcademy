import jwt from "jsonwebtoken";

export const generateToken = (res, user) => {
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  const isProd = process.env.NODE_ENV === "production";

  // ── Cookie settings explained ─────────────────────────
  // Development (localhost):
  //   - secure: false  → cookie sent over HTTP (localhost has no HTTPS)
  //   - sameSite: "lax" → works for same-site; but localhost:5173 → localhost:5000
  //     is treated as same-site by browsers (same hostname, different port)
  //     so "lax" is fine for local dev.
  //
  // Production:
  //   - secure: true   → cookie only sent over HTTPS
  //   - sameSite: "none" → required when frontend and backend are on different
  //     domains/subdomains (e.g. app.example.com → api.example.com)
  //     "none" REQUIRES secure: true, otherwise browser rejects the cookie.

  res.cookie("token", token, {
    httpOnly: true,
    secure:   isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge:   7 * 24 * 60 * 60 * 1000, // 7 days
    path:     "/",
  });

  return token;
};
