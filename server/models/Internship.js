const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    applicationId: { type: String, unique: true, sparse: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    college: { type: String, trim: true },
    degree: { type: String, trim: true },
    cgpa: { type: String, trim: true },
    skills: [{ type: String, trim: true }],
    github: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    portfolio: { type: String, trim: true },
    position: { type: String, trim: true },
    experience: { type: String, trim: true },
    coverLetter: { type: String, trim: true },
    internshipRole: { type: String, trim: true },
    resumeUrl: { type: String, default: "" },
    resumeOriginalName: { type: String, default: "" },
    resumeMimetype: { type: String, default: "" },
    // Stored only when no cloud storage is configured; never selected by default.
    resumeBuffer: { type: Buffer, select: false },
    status: {
      type: String,
      enum: ["Applied", "Reviewed", "Shortlisted", "Interviewing", "Selected", "Rejected", "Withdrawn"],
      default: "Applied",
    },
    adminNotes: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Internship || mongoose.model("Internship", internshipSchema);
