const Client = require("../models/Client");
const Project = require("../models/Project");
const asyncHandler = require("../utils/asyncHandler");
const { createOneTimeToken } = require("../utils/security");
const { sendClientInvitation } = require("../utils/email");
const { logAudit } = require("../utils/notify");

const frontendBase = () =>
  (process.env.CLIENT_URL || "http://127.0.0.1:5173").split(",")[0].trim();

const escapeRx = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* GET /api/clients (admin) */
exports.listClients = asyncHandler(async (req, res) => {
  const { search = "", status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (search) {
    const rx = new RegExp(escapeRx(search), "i");
    filter.$or = [{ name: rx }, { email: rx }, { company: rx }, { clientId: rx }];
  }
  const p = Math.max(1, Number(page) || 1);
  const l = Math.min(100, Math.max(1, Number(limit) || 20));
  const [clients, total] = await Promise.all([
    Client.find(filter).sort({ createdAt: -1 }).skip((p - 1) * l).limit(l),
    Client.countDocuments(filter),
  ]);
  return res.json({ success: true, clients, pagination: { page: p, limit: l, total, pages: Math.ceil(total / l) } });
});

/* GET /api/clients/me (client) */
exports.getMe = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.user.id);
  return res.json({ success: true, client });
});

/* PATCH /api/clients/me (client: own profile fields only) */
exports.updateMe = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.user.id);
  ["name", "phone", "company"].forEach((f) => {
    if (typeof req.body[f] === "string") client[f] = req.body[f];
  });
  await client.save();
  return res.json({ success: true, client });
});

/* GET /api/clients/:id (admin any; client only self) */
exports.getClient = asyncHandler(async (req, res) => {
  if (req.user.role === "client" && String(req.user.id) !== req.params.id) {
    return res.status(403).json({ success: false, message: "You can only access your own account" });
  }
  const client = await Client.findById(req.params.id);
  if (!client) return res.status(404).json({ success: false, message: "Client not found" });
  const projects = await Project.find({ client: client._id }).sort({ createdAt: -1 });
  return res.json({ success: true, client, projects });
});

/* PATCH /api/clients/:id (admin) */
exports.updateClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);
  if (!client) return res.status(404).json({ success: false, message: "Client not found" });
  ["name", "email", "company", "phone"].forEach((f) => {
    if (typeof req.body[f] === "string") client[f] = f === "email" ? req.body[f].toLowerCase() : req.body[f];
  });
  await client.save();
  await logAudit(req, "client.update", "Client", client._id);
  return res.json({ success: true, client });
});

/* PATCH /api/clients/:id/status (admin) — also reissue invitation when set to Invited */
exports.updateClientStatus = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);
  if (!client) return res.status(404).json({ success: false, message: "Client not found" });
  client.status = req.body.status;
  if (req.body.status === "Invited" && !client.password) {
    const { token, hash, expiresAt } = createOneTimeToken(1000 * 60 * 60 * 48);
    client.inviteTokenHash = hash;
    client.inviteExpires = expiresAt;
    await client.save();
    const link = `${frontendBase()}/client/set-password?token=${token}`;
    await sendClientInvitation(client, link);
    if (process.env.NODE_ENV !== "production") console.log(`[clients:dev] invitation reissued for ${client.email}: ${link}`);
  } else {
    await client.save();
  }
  await logAudit(req, "client.status", "Client", client._id, { status: client.status });
  return res.json({ success: true, client });
});
