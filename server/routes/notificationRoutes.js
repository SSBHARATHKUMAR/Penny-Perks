const express = require("express");
const { auth } = require("../middleware/auth");
const {
  listNotifications,
  unreadCount,
  markRead,
  markAllRead,
} = require("../controllers/notificationController");

const router = express.Router();

router.get("/", auth, listNotifications);
router.get("/unread-count", auth, unreadCount);
router.patch("/read-all", auth, markAllRead);
router.patch("/:id/read", auth, markRead);

module.exports = router;
