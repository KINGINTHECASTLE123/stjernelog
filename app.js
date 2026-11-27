import "dotenv/config";
import express from "express";

const app = express();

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

import authRouter from "./routers/authRouter.js";
app.use(authRouter);

import observationsRouter from "./routers/observationsRouter.js";
app.use(observationsRouter);

import targetsRouter from "./routers/targetsRouter.js";
app.use(targetsRouter);

import forecastsRouter from "./routers/forecastsRouter.js";
app.use(forecastsRouter);

const PORT = process.env.PORT ?? 9090;

app.all("/{*splat}", (req, res) => {
  res.status(404).send({ message: "Route not found" });
});

app.listen(PORT, (error) => {
  if (error) {
    console.log("Error starting the server", error);
    return;
  }
  console.log("Server is running on port", 9090);
});
