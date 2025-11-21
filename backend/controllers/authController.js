import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ============================
// REGISTER USER
// ============================
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if email already exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return res.json({ success: true, message: "User registered", user });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// ============================
// LOGIN USER
// ============================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      "secretKey",
      { expiresIn: "7d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      role: user.role,
      user,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// ============================
// GET LOGGED-IN USER DETAILS
// ============================
export const getMe = async (req, res) => {
  try {
    // req.user.id is coming from JWT (authMiddleware)
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    return res.json({ success: true, user });
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch user" });
  }
};
