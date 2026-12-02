import "dotenv/config";

import express from "express";

import "./database/createDatabase.js";

const app = express();

import helmet from "helmet";
app.use(helmet());

app.use(express.json());

import session from "express-session";
app.use(
  session({
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", secure: false },
  }),
);

import { rateLimit } from "express-rate-limit";
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  legacyHeaders: false,
});
app.use(limiter);

const authenticationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // Limit each IP to 5 requests per `window` (here, per 15 minutes).
  legacyHeaders: false,
  message: {
    message: "Too many login or signup attempts. Try again later.",
  },
});
app.use(["/api/login", "/api/signup"], authenticationLimiter);

import authRouter from "./routers/authRouter.js";
app.use(authRouter);

app.all("/{*splat}", (req, res) => {
  res.status(404).send({ message: "Route not found" });
});

const PORT = process.env.PORT ?? 9090;

app.listen(PORT, (error) => {
  if (error) {
    console.log("Error starting the server", error);
    return;
  }
  console.log("Server is running on port", 9090);
});
