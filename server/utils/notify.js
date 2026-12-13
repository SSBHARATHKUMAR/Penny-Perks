const mongoose = require("mongoose");
const Notification = require("../models/Notification");
const { AuditLog } = require("../models/Content");
const { sendEmail } = require("./email");

const isDbReady = () => mongoose.connection.readyState === 1;

/** Best-effort: notifications/email must never break the primary request. */
const notify = async ({ recipientType, client, type, title, message, link = "", email }) => {
  try {
    if (isDbReady()) {
      await Notification.create({ recipientType, client, type, title, message, link, isRead: false });
    }
  } catch (e) {
    console.error("[notify] failed:", e.message);
  }
  if (email) {
    await sendEmail(email).catch(() => {});
  }
};

const logAudit = async (req, action, targetType, targetId, metadata) => {
  try {
    if (!isDbReady()) return;
    await AuditLog.create({
      actorType: req?.user?.role === "admin" ? "Admin" : req?.user?.role === "client" ? "Client" : "Public",
      actorId: req?.user?.id,
      action,
      targetType,
      targetId,
      metadata,
      ip: req?.ip,
    });
  } catch (_) {
    /* audit logging is best-effort */
  }
};

module.exports = { notify, logAudit };
