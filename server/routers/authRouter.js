import { Router } from "express";
import { hashPassword, comparePassword } from "../util/passwordUtil.js";
import { sendWelcomeEmail } from "../util/emailUtil.js";
import db from "../database/connection.js";

const router = Router();

function isLoggedIn(req, res, next) {
  if (!req.session.user) {
    return res.status(401).send({ message: "You must be logged in" });
  }
  next();
}

// Signup
router.post("/api/signup", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ message: "Email and password are required" });
  }

  const existingUser = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(email);
  if (existingUser) {
    return res.status(409).send({ message: "Email is already in use" });
  }

  const hashedPassword = await hashPassword(password);

  db.prepare("INSERT INTO users (email, password) VALUES (?, ?)").run(
    email,
    hashedPassword,
  );

  try {
    await sendWelcomeEmail(email);
  } catch (error) {
    console.error("Could not send welcome email:", error);
  }

  res.status(201).send({ message: "User created" });
});

// Login
router.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ message: "Email and password are required" });
  }

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

  if (!user || !(await comparePassword(password, user.password))) {
    return res.status(401).send({ message: "Wrong email or password" });
  }

  req.session.user = {
    id: user.id,
    email: user.email,
  };

  res.send({ data: req.session.user });
});

// Logout
router.post("/api/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).send({ message: "Could not log out" });
    }

    res.send({ message: "Logged out" });
  });
});

// Get the logged in user profile
router.get("/api/profile", isLoggedIn, (req, res) => {
  res.send({ data: req.session.user });
});

export default router;
