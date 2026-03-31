const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const createToken = (user) =>
  jwt.sign({ id: user._id, role: user.role, name: user.name }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role === "admin" ? "admin" : "user",
    });

    const token = createToken(user);
    res.status(201).json({ token, user: { id: user._id, name: user.name, role: user.role, budget: user.budget } });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const token = createToken(user);
    res.json({ token, user: { id: user._id, name: user.name, role: user.role, budget: user.budget } });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

const me = async (req, res) => {
  const user = await User.findById(req.user.id)
    .select("name email role budget teamPlayers")
    .populate("teamPlayers", "name role country soldPrice image");

  res.json(user);
};

module.exports = { register, login, me };
