
import express from "express";
import { verifyToken, requireRole } from "../middleware/auth.middleware.js";
import {
  getDashboardSummary,
  getApplicationReport,
  getStartupReport,
  getEvaluationReport,
} from "../controllers/report.controller.js";

const router = express.Router();

// Admin only: Dashboard summary
router.get(
  "/dashboard",
  verifyToken,
  requireRole("admin"),
  getDashboardSummary
);

// Admin only: Application report
router.get(
  "/applications",
  verifyToken,
  requireRole("admin"),
  getApplicationReport
);

// Admin only: Startup report
router.get(
  "/startups",
  verifyToken,
  requireRole("admin"),
  getStartupReport
);

// Admin only: Evaluation report
router.get(
  "/evaluations",
  verifyToken,
  requireRole("admin"),
  getEvaluationReport
);

export default router;
