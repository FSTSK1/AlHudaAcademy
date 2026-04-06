import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";
import User from "../models/user.model.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password?.trim())
      return res.status(400).json({ message: "All fields are required" });

    if (await User.findOne({ email: email.toLowerCase() }))
      return res.status(400).json({ message: "An account with this email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name:     name.trim(),
      email:    email.toLowerCase().trim(),
      password: hashed,
      role:     "user",
    });

    generateToken(res, user);

    res.status(201).json({
      message: "Account created successfully",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed. Please try again." });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim())
      return res.status(400).json({ message: "Email and password are required" });

    const user = await User.findOne({ email: email.toLowerCase().trim() });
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
  } catch (error) {
    res.status(500).json({ message: "Login failed. Please try again." });
  }
};

export const logout = (req, res) => {
  const isProd = process.env.NODE_ENV === "production";

  // Must match the same options used when setting the cookie
  res.cookie("token", "", {
    httpOnly: true,
    secure:   isProd,
    sameSite: isProd ? "none" : "lax",
    expires:  new Date(0),
    path:     "/",
  });

  res.status(200).json({ message: "Logged out successfully" });
};

export const getMe = (req, res) => {
  const { _id, name, email, role } = req.user;
  res.json({ id: _id, name, email, role });
};
