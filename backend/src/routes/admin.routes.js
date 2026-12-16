
import express from "express";
import {
  verifyToken,
  requireRole,
} from "../middleware/auth.middleware.js";

import { getUsers } from "../controllers/admin.controller.js";

const router = express.Router();

// Admin: View all users and their roles
router.get(
  "/users",
  verifyToken,
  requireRole("admin"),
  getUsers
);

export default router;
