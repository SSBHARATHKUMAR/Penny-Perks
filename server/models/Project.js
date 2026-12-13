const mongoose = require("mongoose");
const { createId } = require("../utils/id");

const milestoneSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    dueDate: { type: Date },
    status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
    completedAt: { type: Date },
  },
  { _id: true }
);

const deliverableSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, trim: true },
    status: { type: String, enum: ["Planned", "In Progress", "Delivered"], default: "Planned" },
  },
  { _id: true }
);

const projectSchema = new mongoose.Schema(
  {
    projectId: { type: String, unique: true, sparse: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    projectType: { type: String, trim: true },
    status: {
      type: String,
      enum: ["Planned", "Active", "OnHold", "Completed", "Cancelled"],
      default: "Planned",
    },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    budget: { type: Number, default: 0, min: 0 },
    amountPaid: { type: Number, default: 0, min: 0 },
    paymentStatus: {
      type: String,
      enum: ["NotApplicable", "Unpaid", "Partial", "Paid", "Overdue"],
      default: "Unpaid",
    },
    startDate: { type: Date },
    expectedCompletion: { type: Date },
    completedAt: { type: Date },
    assignedTeam: [{ type: String, trim: true }],
    deliverables: [deliverableSchema],
    milestones: [milestoneSchema],
    internalNotes: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

projectSchema.pre("validate", function (next) {
  if (!this.projectId) this.projectId = createId("PPPROJ");
  next();
});

module.exports = mongoose.models.Project || mongoose.model("Project", projectSchema);
