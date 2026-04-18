// ── IMPORTANT: dotenv MUST be the very first import ──────
// ES module imports are hoisted, but dotenv/config populates process.env
// synchronously when this module executes. Any config file that reads
// process.env at module level (e.g. razorpay.js) must NOT be imported
// before this line — we solve that with lazy initialization in those files.
import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import liveClassRoutes from "./routes/liveClass.routes.js";
import startCronJobs from "./utils/cron.js";
import { UPLOADS_DIR } from "./middleware/multer.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

connectDB();
startCronJobs();

// ── 1. CORS ───────────────────────────────────────────────
// Must come FIRST — before any route or body parser.
// credentials: true is required for HTTP-only cookie auth.
// origin must be an exact URL (not "*") when credentials: true.
app.use(
  cors({
    origin:         process.env.CLIENT_URL || "http://localhost:5173",
    credentials:    true,
    methods:        ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ── 2. Security headers ───────────────────────────────────
app.use(
  helmet({
    // Allow the React frontend (different origin) to load images from /uploads
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// ── 3. Body + cookie parsing ──────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // required to read req.cookies.token

// ── 4. Static file serving ────────────────────────────────
// Absolute path prevents issues when server is started from a different cwd
//app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads", express.static(UPLOADS_DIR));

// ── 5. Rate limiting ──────────────────────────────────────
// Skipped in development to avoid false 429s during hot-reload / testing.
// Specific routes registered BEFORE the general /api catch-all.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max:      10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: { message: "Too many attempts. Please try again after 15 minutes." },
  skip: () => process.env.NODE_ENV === "development",
});

const generalLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max:      200,
  standardHeaders: true,
  legacyHeaders:   false,
  message: { message: "Too many requests. Please slow down." },
  skip: () => process.env.NODE_ENV === "development",
});

app.use("/api/auth/login",    authLimiter);
app.use("/api/auth/register", authLimiter);
app.use("/api",               generalLimiter);

// ── 6. API Routes ─────────────────────────────────────────
app.use("/api/auth",       authRoutes);
app.use("/api",            courseRoutes);
app.use("/api/admin",      adminRoutes);
app.use("/api/payment",    paymentRoutes);
app.use("/api/live-class", liveClassRoutes);

// ── 7. Global error handler ───────────────────────────────
// Catches any error passed via next(err) from route handlers
app.use((err, req, res, next) => {
  console.error("[SERVER ERROR]", err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT} [${process.env.NODE_ENV}]`)
);
