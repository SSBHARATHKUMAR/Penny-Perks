const Notification = require("../models/Notification");
const asyncHandler = require("../utils/asyncHandler");

const belongsToUser = (req, n) =>
  req.user.role === "admin"
    ? n.recipientType === "Admin"
    : n.recipientType === "Client" && String(n.client) === String(req.user.id);

const serialize = (req, n) => {
  const obj = n.toObject ? n.toObject() : { ...n };
  obj.isRead =
    req.user.role === "admin"
      ? (obj.readBy || []).map(String).includes(String(req.user.id))
      : Boolean(obj.isRead);
  return obj;
};

exports.listNotifications = asyncHandler(async (req, res) => {
  const filter =
    req.user.role === "admin"
      ? { recipientType: "Admin" }
      : { recipientType: "Client", client: req.user.id };
  const all = await Notification.find(filter).sort({ createdAt: -1 }).limit(100);
  const notifications = all.map((n) => serialize(req, n));
  const unread = notifications.filter((n) => !n.isRead).length;
  return res.json({ success: true, notifications, unreadCount: unread });
});

exports.unreadCount = asyncHandler(async (req, res) => {
  const filter =
    req.user.role === "admin"
      ? { recipientType: "Admin", readBy: { $ne: req.user.id } }
      : { recipientType: "Client", client: req.user.id, isRead: false };
  const count = await Notification.countDocuments(filter);
  return res.json({ success: true, unreadCount: count });
});

exports.markRead = asyncHandler(async (req, res) => {
  const n = await Notification.findById(req.params.id);
  if (!n) return res.status(404).json({ success: false, message: "Notification not found" });
  if (!belongsToUser(req, n)) return res.status(403).json({ success: false, message: "Not your notification" });
  if (req.user.role === "admin") {
    if (!n.readBy.map(String).includes(String(req.user.id))) n.readBy.push(req.user.id);
  } else {
    n.isRead = true;
  }
  await n.save();
  return res.json({ success: true, notification: serialize(req, n) });
});

exports.markAllRead = asyncHandler(async (req, res) => {
  if (req.user.role === "admin") {
    await Notification.updateMany(
      { recipientType: "Admin", readBy: { $ne: req.user.id } },
      { $push: { readBy: req.user.id } }
    );
  } else {
    await Notification.updateMany(
      { recipientType: "Client", client: req.user.id, isRead: false },
      { $set: { isRead: true } }
    );
  }
  return res.json({ success: true, message: "All notifications marked read" });
});
