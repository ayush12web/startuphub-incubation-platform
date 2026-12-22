
import express from "express";

import {
  verifyToken,
  requireRole,
} from "../middleware/auth.middleware.js";

import { uploadDocument } from "../middleware/upload.middleware.js";

import {
  createApplication,
  getApplications,
  getMyApplications,
  getApplicationById,
  getApplicationDocuments,
  uploadApplicationDocument,
  getApplicationStatusHistory,
  changeApplicationStatus,
} from "../controllers/application.controller.js";

const router = express.Router();

// Application management
router.post(
  "/",
  verifyToken,
  requireRole("student"),
  createApplication
);

router.get("/", verifyToken, getApplications);

router.get(
  "/my",
  verifyToken,
  requireRole("student"),
  getMyApplications
);

router.get("/:id", verifyToken, getApplicationById);

// Application documents
router.get(
  "/:id/documents",
  verifyToken,
  getApplicationDocuments
);

router.post(
  "/:id/documents",
  verifyToken,
  requireRole("student"),
  uploadDocument,
  uploadApplicationDocument
);

// Application status
router.patch(
  "/:id/status",
  verifyToken,
  requireRole("admin"),
  changeApplicationStatus
);

// Application history
router.get(
  "/:id/history",
  verifyToken,
  getApplicationStatusHistory
);

export default router;
