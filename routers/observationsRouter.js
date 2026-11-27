import { Router } from "express";
import { isLoggedIn } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/api/observations", isLoggedIn, (req, res) => {
  res.send({ data: [] });
});

export default router;
