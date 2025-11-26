import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export const seedDefaultManager = async () => {
  const existing = await User.findOne({ email: "admin@restaurant.com" });
  if (existing) return;
  const passwordHash = await bcrypt.hash("admin123", 10);
  await User.create({
    name: "Admin",
    email: "admin@restaurant.com",
    passwordHash,
    role: "manager",
  });
  console.log("✅ Seeded default manager: admin@restaurant.com / admin123");
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
};
