const Internship = require("../models/Internship");
const asyncHandler = require("../utils/asyncHandler");
const { createId } = require("../utils/id");
const { uploadBuffer } = require("../utils/cloudinary");
const { notify, logAudit } = require("../utils/notify");
const { sendApplicationReceived, sendApplicationAdminNotice } = require("../utils/email");

const normalizeSkills = (skills) => {
  if (Array.isArray(skills)) return skills.map((s) => String(s).trim()).filter(Boolean);
  if (typeof skills === "string") return skills.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
};

/* POST /api/internships  (public, optional resume upload) */
exports.createApplication = asyncHandler(async (req, res) => {
  const b = req.body || {};
  let resumeUrl = "";
  let resumeBuffer;
  let resumeOriginalName = "";
  let resumeMimetype = "";
  if (req.file) {
    resumeOriginalName = req.file.originalname;
    resumeMimetype = req.file.mimetype;
    const uploaded = await uploadBuffer(req.file, "penny-perks/resumes").catch(() => null);
    if (uploaded?.url) resumeUrl = uploaded.url;
    else resumeBuffer = req.file.buffer; // downloaded later via protected endpoint
  }

  const application = await Internship.create({
    applicationId: createId("PPINT"),
    fullName: b.fullName,
    email: String(b.email).toLowerCase(),
    phone: b.phone,
    college: b.college,
    degree: b.degree,
    cgpa: b.cgpa,
    skills: normalizeSkills(b.skills),
    github: b.github,
    linkedin: b.linkedin,
    portfolio: b.portfolio,
    position: b.position || b.internshipRole,
    internshipRole: b.internshipRole || b.position,
    experience: b.experience,
    coverLetter: b.coverLetter,
    resumeUrl,
    resumeOriginalName,
    resumeMimetype,
    resumeBuffer,
    status: "Applied",
  });

  await notify({
    recipientType: "Admin",
    type: "internship_application",
    title: "New internship application",
    message: `${application.fullName} applied${application.position ? ` for ${application.position}` : ""}.`,
    link: "/admin/dashboard",
  });
  await sendApplicationReceived(application);
  await sendApplicationAdminNotice(application);
  await logAudit(req, "internship.create", "Internship", application._id);

  const { resumeBuffer: _ignored, ...safe } = application.toObject();
  return res.status(201).json({ success: true, application: safe });
});

/* GET /api/internships (admin, search/status/pagination) */
exports.getApplications = asyncHandler(async (req, res) => {
  const { search = "", status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (search) {
    const rx = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ fullName: rx }, { email: rx }, { college: rx }, { skills: rx }];
  }
  const p = Math.max(1, Number(page) || 1);
  const l = Math.min(100, Math.max(1, Number(limit) || 20));
  const [applications, total] = await Promise.all([
    Internship.find(filter).sort({ createdAt: -1 }).skip((p - 1) * l).limit(l),
    Internship.countDocuments(filter),
  ]);
  return res.json({
    success: true,
    applications,
    pagination: { page: p, limit: l, total, pages: Math.ceil(total / l) },
  });
});

exports.getApplication = asyncHandler(async (req, res) => {
  const application = await Internship.findById(req.params.id);
  if (!application) return res.status(404).json({ success: false, message: "Application not found" });
  return res.json({ success: true, application });
});

/* PATCH|PUT /api/internships/:id/status (admin) */
exports.updateStatus = asyncHandler(async (req, res) => {
  const application = await Internship.findById(req.params.id);
  if (!application) return res.status(404).json({ success: false, message: "Application not found" });
  if (req.body.status) application.status = req.body.status;
  if (typeof req.body.adminNotes === "string") application.adminNotes = req.body.adminNotes;
  await application.save();
  await logAudit(req, "internship.status_update", "Internship", application._id, { status: application.status });
  return res.json({ success: true, application });
});

exports.deleteApplication = asyncHandler(async (req, res) => {
  const application = await Internship.findByIdAndDelete(req.params.id);
  if (!application) return res.status(404).json({ success: false, message: "Application not found" });
  await logAudit(req, "internship.delete", "Internship", application._id);
  return res.json({ success: true, message: "Application deleted" });
});

/* GET /api/internships/:id/resume (admin only) */
exports.downloadResume = asyncHandler(async (req, res) => {
  const application = await Internship.findById(req.params.id).select("+resumeBuffer resumeUrl resumeOriginalName resumeMimetype");
  if (!application) return res.status(404).json({ success: false, message: "Application not found" });
  if (application.resumeUrl) return res.redirect(application.resumeUrl);
  if (!application.resumeBuffer) {
    return res.status(404).json({ success: false, message: "No resume was uploaded for this application" });
  }
  res.setHeader("Content-Type", application.resumeMimetype || "application/octet-stream");
  res.setHeader("Content-Disposition", `attachment; filename="${application.resumeOriginalName || "resume"}"`);
  return res.send(application.resumeBuffer);
});
