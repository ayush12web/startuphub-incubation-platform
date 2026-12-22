
import express from "express";
import { verifyToken, requireRole } from "../middleware/auth.middleware.js";
import {
  assignMentor,
  getAssignments,
  getAssignmentById,
  getMentorAssignments,
  updateAssignmentStatus,
} from "../controllers/mentorAssignment.controller.js";

const router = express.Router();

// Admin: Assign a mentor
router.post(
  "/",
  verifyToken,
  requireRole("admin"),
  assignMentor
);

// Admin: View all assignments
router.get(
  "/",
  verifyToken,
  requireRole("admin"),
  getAssignments
);

// Mentor/Admin: View assignments for a mentor
router.get(
  "/mentor/:mentorId",
  verifyToken,
  getMentorAssignments
);

// Admin: View one assignment
router.get(
  "/:id",
  verifyToken,
  requireRole("admin"),
  getAssignmentById
);

// Admin: Update assignment status
router.patch(
  "/:id/status",
  verifyToken,
  requireRole("admin"),
  updateAssignmentStatus
);

export default router;
