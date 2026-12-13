const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipientType: { type: String, enum: ["Admin", "Client"], required: true },
    // For Client notifications: the owning client. For Admin broadcast: null (all admins).
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", index: true },
    type: { type: String, trim: true, required: true },
    title: { type: String, trim: true, required: true },
    message: { type: String, trim: true, default: "" },
    link: { type: String, trim: true, default: "" },
    isRead: { type: Boolean, default: false },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "Admin" }],
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
