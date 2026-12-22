
import express from "express";
import { verifyToken, requireRole } from "../middleware/auth.middleware.js";

import {
  getStudentProfile,
  updateStudentProfile,
  getStudentDashboard,
} from "../controllers/student.controller.js";

const router = express.Router();

// Student profile
router.get(
  "/profile",
  verifyToken,
  requireRole("student"),
  getStudentProfile
);

router.put(
  "/profile",
  verifyToken,
  requireRole("student"),
  updateStudentProfile
);

// Student dashboard
router.get(
  "/dashboard",
  verifyToken,
  requireRole("student"),
  getStudentDashboard
);

export default router;
