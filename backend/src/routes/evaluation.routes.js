
import express from "express";
import { verifyToken, requireRole } from "../middleware/auth.middleware.js";

import {
  createEvaluation,
  getEvaluations,
  getEvaluationById,
  getApplicationEvaluations,
  updateEvaluation,
  getEvaluationCriteria,
  createEvaluationCriterion,
  updateEvaluationCriterion,
  getEvaluationScores,
  addEvaluationScore,
} from "../controllers/evaluation.controller.js";

const router = express.Router();

// Evaluation criteria
router.get("/criteria", verifyToken, getEvaluationCriteria);
router.post(
  "/criteria",
  verifyToken,
  requireRole("admin"),
  createEvaluationCriterion
);
router.put(
  "/criteria/:id",
  verifyToken,
  requireRole("admin"),
  updateEvaluationCriterion
);

// Application evaluations
router.get("/", verifyToken, getEvaluations);
router.get("/application/:applicationId", verifyToken, getApplicationEvaluations);
router.get("/:id", verifyToken, getEvaluationById);

// Evaluation management
router.post("/", verifyToken, requireRole("mentor"), createEvaluation);
router.put("/:id", verifyToken, requireRole("admin"), updateEvaluation);

// Evaluation scores
router.get("/:id/scores", verifyToken, getEvaluationScores);
router.post("/:id/scores", verifyToken, requireRole("mentor"), addEvaluationScore);

export default router;
