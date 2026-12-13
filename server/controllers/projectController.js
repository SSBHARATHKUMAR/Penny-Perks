const Project = require("../models/Project");
const Client = require("../models/Client");
const asyncHandler = require("../utils/asyncHandler");
const { notify, logAudit } = require("../utils/notify");
const { sendProjectUpdate } = require("../utils/email");

const CLIENT_HIDDEN = ["internalNotes"];

const serialize = (project, role) => {
  const obj = project.toObject ? project.toObject() : { ...project };
  if (role === "client") CLIENT_HIDDEN.forEach((f) => delete obj[f]);
  return obj;
};

const ownClientId = (req) => (req.user.role === "client" ? req.user.id : null);

const assertCanAccess = (req, project) => {
  if (req.user.role === "client" && String(project.client) !== String(req.user.id)) return false;
  return true;
};

/* CREATE (admin) */
exports.createProject = asyncHandler(async (req, res) => {
  const b = req.body || {};
  const client = await Client.findById(b.client);
  if (!client) return res.status(400).json({ success: false, message: "A valid client is required" });
  const project = await Project.create(b);
  await notify({
    recipientType: "Client",
    client: client._id,
    type: "project_created",
    title: "New project started",
    message: `"${project.name}" has been created for your account.`,
    link: "/client/dashboard",
  });
  await logAudit(req, "project.create", "Project", project._id, { client: String(client._id) });
  return res.status(201).json({ success: true, project: serialize(project, "admin") });
});

/* LIST — admin: all/filtered; client: own only (enforced server-side) */
exports.listProjects = asyncHandler(async (req, res) => {
  const filter = {};
  const own = ownClientId(req);
  if (own) filter.client = own;
  else if (req.query.client) filter.client = req.query.client;
  if (req.query.status) filter.status = req.query.status;
  const projects = await Project.find(filter).sort({ createdAt: -1 }).populate("client", "name email company");
  return res.json({
    success: true,
    projects: projects.map((p) => serialize(p, req.user.role)),
  });
});

exports.getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id).populate("client", "name email company clientId");
  if (!project) return res.status(404).json({ success: false, message: "Project not found" });
  if (!assertCanAccess(req, project)) {
    return res.status(403).json({ success: false, message: "You can only access your own projects" });
  }
  return res.json({ success: true, project: serialize(project, req.user.role) });
});

const UPDATABLE = [
  "name", "description", "projectType", "status", "progress", "budget", "amountPaid",
  "paymentStatus", "startDate", "expectedCompletion", "assignedTeam", "deliverables",
  "milestones", "internalNotes", "client",
];

/* UPDATE (admin) */
exports.updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: "Project not found" });
  const before = `${project.status}|${project.progress}|${project.paymentStatus}`;
  UPDATABLE.forEach((f) => {
    if (req.body[f] !== undefined) project[f] = req.body[f];
  });
  if (project.status === "Completed" && !project.completedAt) project.completedAt = new Date();
  // Keep milestone completion timestamps in sync.
  project.milestones.forEach((m) => {
    if (m.status === "Completed" && !m.completedAt) m.completedAt = new Date();
    if (m.status !== "Completed") m.completedAt = undefined;
  });
  await project.save();

  const changed = `${project.status}|${project.progress}|${project.paymentStatus}` !== before;
  const client = await Client.findById(project.client);
  if (changed && client) {
    await notify({
      recipientType: "Client",
      client: client._id,
      type: "project_updated",
      title: "Project updated",
      message: `"${project.name}" is now ${project.status} (${project.progress}%). Payment: ${project.paymentStatus}.`,
      link: "/client/dashboard",
    });
    await sendProjectUpdate(client, project);
  }
  await logAudit(req, "project.update", "Project", project._id, { status: project.status, progress: project.progress });
  return res.json({ success: true, project: serialize(project, "admin") });
});

exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: "Project not found" });
  await logAudit(req, "project.delete", "Project", project._id);
  return res.json({ success: true, message: "Project deleted" });
});
