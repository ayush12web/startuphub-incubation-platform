import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { register, login, logout } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", verifyToken, logout);

router.get("/me", verifyToken, (req, res) => {
  return res.status(200).json({ success: true, user: req.user });
});

export default router;
