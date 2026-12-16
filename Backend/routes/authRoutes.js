import express from "express";
import { registerUser,loginUser } from "../controllers/authController.js";
import { rateLimit } from "express-rate-limit";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});
const router= express.Router();

router.post("/register",registerUser);
router.post("/login", loginLimiter, loginUser);

export default router;