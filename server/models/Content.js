const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    category: { type: String, enum: ["Leadership", "Team"], default: "Team" },
    bio: { type: String, trim: true, default: "" },
    photoUrl: { type: String, trim: true, default: "" },
    linkedinUrl: { type: String, trim: true, default: "" },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    type: { type: String, enum: ["News", "Blog"], required: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, trim: true, default: "" },
    body: { type: String, trim: true, default: "" },
    coverImageUrl: { type: String, trim: true, default: "" },
    authorName: { type: String, trim: true, default: "Penny Perks" },
    status: { type: String, enum: ["Draft", "Published"], default: "Draft" },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

const jobOpeningSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    department: { type: String, trim: true, default: "" },
    type: { type: String, trim: true, default: "Internship" },
    location: { type: String, trim: true, default: "Tamil Nadu" },
    description: { type: String, trim: true, default: "" },
    requirements: { type: String, trim: true, default: "" },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const auditLogSchema = new mongoose.Schema(
  {
    actorType: { type: String, enum: ["Admin", "Client", "Public", "System"] },
    actorId: { type: mongoose.Schema.Types.ObjectId },
    action: { type: String, required: true, trim: true },
    targetType: { type: String, trim: true },
    targetId: { type: mongoose.Schema.Types.ObjectId },
    metadata: { type: mongoose.Schema.Types.Mixed },
    ip: { type: String },
  },
  { timestamps: true }
);

module.exports = {
  TeamMember: mongoose.models.TeamMember || mongoose.model("TeamMember", teamMemberSchema),
  Post: mongoose.models.Post || mongoose.model("Post", postSchema),
  JobOpening:
    mongoose.models.JobOpening || mongoose.model("JobOpening", jobOpeningSchema),
  AuditLog: mongoose.models.AuditLog || mongoose.model("AuditLog", auditLogSchema),
};
