const mongoose = require("mongoose");

const pricingSchema = new mongoose.Schema(
  {
    requestId: { type: String, unique: true, sparse: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    businessType: { type: String, trim: true },
    city: { type: String, trim: true },
    projectType: { type: String, trim: true },
    budget: { type: String, trim: true },
    description: { type: String, trim: true },
    message: { type: String, trim: true },
    source: { type: String, trim: true, default: "pricing" },
    fileUrl: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    adminNotes: { type: String, trim: true, default: "" },
    approvedClient: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
    decidedAt: { type: Date },
    decidedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.PricingRequest || mongoose.model("PricingRequest", pricingSchema);
