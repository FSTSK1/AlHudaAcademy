import express from "express";
import {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  verifyOtp,
  resetPassword,
} from "../controllers/auth.controller.js";
import { isAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Standard auth
router.post("/register",       register);
router.post("/login",          login);
router.post("/logout",         logout);
router.get("/me",        isAuth, getMe);

// Forgot password flow (3 steps)
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp",      verifyOtp);
router.post("/reset-password",  resetPassword);

export default router;
