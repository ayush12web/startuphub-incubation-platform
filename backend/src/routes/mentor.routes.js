
import express from "express";
import {
  verifyToken,
  requireRole,
} from "../middleware/auth.middleware.js";

import {
  getMentorById,
  getMentors,
  updateMentorProfile,
  getMentorDashboard,
  getMentorStartups,
} from "../controllers/mentor.controller.js";

const router = express.Router();

// Admin: View all mentors
router.get(
  "/",
  verifyToken,
  requireRole("admin"),
  getMentors
);

// Mentor: Dashboard
router.get(
  "/dashboard",
  verifyToken,
  requireRole("mentor"),
  getMentorDashboard
);

// Mentor: View assigned startups
router.get(
  "/startups",
  verifyToken,
  requireRole("mentor"),
  getMentorStartups
);

// View mentor profile
router.get("/:id", verifyToken, getMentorById);

// Update mentor profile
router.put("/:id", verifyToken, updateMentorProfile);

export default router;
