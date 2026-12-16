
import express from "express";
import { verifyToken, requireRole } from "../middleware/auth.middleware.js";
import {
  createStartup,
  getStartups,
  getStartupById,
  updateStartup,
  deleteStartup,
  getStartupMembers,
  addStartupMember,
} from "../controllers/startup.controller.js";

const router = express.Router();

// Any authenticated user: View startups
router.get("/", verifyToken, getStartups);
router.get("/:id", verifyToken, getStartupById);

// View permitted startup memberships
router.get("/:id/members", verifyToken, getStartupMembers);

// Admin only: Manage startups
router.post("/", verifyToken, requireRole("admin"), createStartup);
router.put("/:id", verifyToken, requireRole("admin"), updateStartup);
router.delete("/:id", verifyToken, requireRole("admin"), deleteStartup);

// Admin only: Add startup members
router.post(
  "/:id/members",
  verifyToken,
  requireRole("admin"),
  addStartupMember
);

export default router;
