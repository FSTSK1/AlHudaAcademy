import bcrypt from "bcryptjs";
import jwt    from "jsonwebtoken";
import User   from "../models/user.model.js";
import { generateToken }     from "../utils/generateToken.js";
import { sendEmail }         from "../utils/email.js";
import { otpEmailTemplate }  from "../utils/emailTemplates.js";
import { generateOtp, otpExpiryTime } from "../utils/otpUtils.js";

const isDev = process.env.NODE_ENV === "development";

// ─────────────────────────────────────────────────────────
// REGISTER
// ─────────────────────────────────────────────────────────
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    if (await User.findOne({ email: email.toLowerCase() }))
      return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user   = await User.create({
      name,
      email:    email.toLowerCase(),
      password: hashed,
    });

    generateToken(res, user);

    res.status(201).json({
      message: "Account created successfully",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("[register]", err.message);
    res.status(500).json({ message: "Registration failed. Please try again." });
  }
};

// ─────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required" });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid email or password" });

    generateToken(res, user);

    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("[login]", err.message);
    res.status(500).json({ message: "Login failed. Please try again." });
  }
};

// ─────────────────────────────────────────────────────────
// LOGOUT
// ─────────────────────────────────────────────────────────
export const logout = (req, res) => {
  const isProd = process.env.NODE_ENV === "production";

  res.cookie("token", "", {
    httpOnly: true,
    secure:   isProd,
    sameSite: isProd ? "none" : "lax",
    expires:  new Date(0),
    path:     "/",
  });

  res.status(200).json({ message: "Logged out successfully" });
};

// ─────────────────────────────────────────────────────────
// GET CURRENT USER  (requires isAuth middleware)
// ─────────────────────────────────────────────────────────
export const getMe = (req, res) => {
  const { _id, name, email, role } = req.user;
  res.json({ id: _id, name, email, role });
};

// ─────────────────────────────────────────────────────────
// FORGOT PASSWORD — Step 1: generate & email OTP
// ─────────────────────────────────────────────────────────
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email is required" });

    const user = await User.findOne({ email: email.toLowerCase() });

    // Don't reveal whether the email exists in our system
    if (!user)
      return res.status(200).json({ message: "If this email is registered, an OTP has been sent." });

    const otp       = generateOtp();
    const hashedOtp = await bcrypt.hash(otp, 10);

    // Always send the real email
    await sendEmail({
      to:      user.email,
      subject: "Your AlHuda Academy Password Reset OTP",
      html:    otpEmailTemplate({ userName: user.name, otp }),
    });

    // In dev, also print OTP to terminal so you can test quickly
    if (isDev) {
      console.log(`\n========================================`);
      console.log(`  DEV — OTP for ${user.email} : ${otp}`);
      console.log(`========================================\n`);
    }

    // Save OTP to DB (only reached if email sent successfully, or in dev mode)
    user.resetPasswordOtp = hashedOtp;
    user.otpExpiry        = otpExpiryTime(10); // valid for 10 minutes
    user.otpAttempts      = 0;
    await user.save();

    res.status(200).json({ message: "If this email is registered, an OTP has been sent." });
  } catch (err) {
    console.error("[forgotPassword]", err.message);

    // Detect SMTP auth failure specifically (Gmail 535 error)
    const isSmtpAuthError = err.code === "EAUTH" || err.responseCode === 535;
    if (isSmtpAuthError) {
      return res.status(500).json({
        message: "Email service error. Please check SMTP credentials in .env",
      });
    }

    res.status(500).json({ message: "Something went wrong. Please try again." });
  }
};

// ─────────────────────────────────────────────────────────
// VERIFY OTP — Step 2: check OTP, return reset token
// ─────────────────────────────────────────────────────────
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp)
      return res.status(400).json({ message: "Email and OTP are required" });

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !user.resetPasswordOtp)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    // Block after 3 wrong attempts
    if (user.otpAttempts >= 3) {
      user.resetPasswordOtp = null;
      user.otpExpiry        = null;
      user.otpAttempts      = 0;
      await user.save();
      return res.status(429).json({ message: "Too many failed attempts. Please request a new OTP." });
    }

    // Check if OTP has expired
    if (new Date() > user.otpExpiry) {
      user.resetPasswordOtp = null;
      user.otpExpiry        = null;
      user.otpAttempts      = 0;
      await user.save();
      return res.status(400).json({ message: "OTP has expired. Please request a new one." });
    }

    // Check if OTP matches
    const isMatch = await bcrypt.compare(otp, user.resetPasswordOtp);
    if (!isMatch) {
      user.otpAttempts += 1;
      await user.save();
      const attemptsLeft = 3 - user.otpAttempts;
      return res.status(400).json({
        message: attemptsLeft > 0
          ? `Incorrect OTP. ${attemptsLeft} attempt(s) remaining.`
          : "Too many failed attempts. Please request a new OTP.",
      });
    }

    // OTP is correct — clear it immediately so it can't be reused
    user.resetPasswordOtp = null;
    user.otpExpiry        = null;
    user.otpAttempts      = 0;
    await user.save();

    // Issue a short-lived token just for the reset step (5 minutes)
    const resetToken = jwt.sign(
      { id: user._id, purpose: "password-reset" },
      process.env.JWT_SECRET,
      { expiresIn: "5m" }
    );

    res.status(200).json({ message: "OTP verified successfully", resetToken });
  } catch (err) {
    console.error("[verifyOtp]", err.message);
    res.status(500).json({ message: "Something went wrong. Please try again." });
  }
};

// ─────────────────────────────────────────────────────────
// RESET PASSWORD — Step 3: set new password
// ─────────────────────────────────────────────────────────
export const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword, confirmPassword } = req.body;

    if (!resetToken || !newPassword || !confirmPassword)
      return res.status(400).json({ message: "All fields are required" });

    if (newPassword !== confirmPassword)
      return res.status(400).json({ message: "Passwords do not match" });

    if (newPassword.length < 8)
      return res.status(400).json({ message: "Password must be at least 8 characters" });

    // Verify the reset token is valid and not expired
    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
    } catch {
      return res.status(400).json({ message: "Reset session expired. Please start over." });
    }

    if (decoded.purpose !== "password-reset")
      return res.status(400).json({ message: "Invalid reset token" });

    const user = await User.findById(decoded.id);
    if (!user)
      return res.status(400).json({ message: "User not found" });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.status(200).json({ message: "Password reset successfully. You can now log in." });
  } catch (err) {
    console.error("[resetPassword]", err.message);
    res.status(500).json({ message: "Something went wrong. Please try again." });
  }
};
