
import express from "express";
import { verifyToken, requireRole } from "../middleware/auth.middleware.js";
import {
  createNotification,
  getNotifications,
  getNotificationById,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../controllers/notification.controller.js";

const router = express.Router();

// Admin: Create a notification
router.post(
  "/",
  verifyToken,
  requireRole("admin"),
  createNotification
);

// View notifications
router.get("/", verifyToken, getNotifications);
router.get("/:id", verifyToken, getNotificationById);

// Mark notifications as read
router.patch("/read-all", verifyToken, markAllNotificationsAsRead);
router.patch("/:id/read", verifyToken, markNotificationAsRead);

export default router;
