const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const Client = require("../models/Client");
const asyncHandler = require("../utils/asyncHandler");
const {
  signToken,
  hashPassword,
  createOneTimeToken,
  hashToken,
  setAuthCookie,
  clearAuthCookie,
} = require("../utils/security");
const { sendPasswordReset } = require("../utils/email");
const { sanitize } = require("../middleware/auth");
const { logAudit } = require("../utils/notify");

const frontendBase = () =>
  (process.env.CLIENT_URL || "http://127.0.0.1:5173").split(",")[0].trim();

const issueSession = (res, account, role) => {
  const token = signToken({ id: account._id, role });
  setAuthCookie(res, token);
  return token;
};

const fail = (res, status, message) => res.status(status).json({ success: false, message });

/* ---------------- Admin ---------------- */

exports.loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email: String(email).toLowerCase() }).select("+password");
  if (!admin || admin.isActive === false || !(await bcrypt.compare(password, admin.password))) {
    return fail(res, 401, "Invalid credentials");
  }
  admin.lastLoginAt = new Date();
  await admin.save();
  const token = issueSession(res, admin, "admin");
  await logAudit(req, "admin.login", "Admin", admin._id);
  return res.json({ success: true, token, admin: sanitize(admin, "admin") });
});

/* ---------------- Client ---------------- */

exports.loginClient = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const client = await Client.findOne({ email: String(email).toLowerCase() }).select("+password");
  if (!client || !client.password || !(await bcrypt.compare(password, client.password))) {
    return fail(res, 401, "Invalid credentials");
  }
  if (client.status === "Disabled") return fail(res, 403, "Account is disabled. Contact Penny Perks support.");
  if (client.status !== "Active") return fail(res, 403, "Account is not activated yet. Please use your invitation link to set your password.");
  client.lastLoginAt = new Date();
  await client.save();
  const token = issueSession(res, client, "client");
  return res.json({ success: true, token, client: sanitize(client, "client") });
});

/* ---------------- Shared session ---------------- */

exports.me = asyncHandler(async (req, res) => {
  const key = req.user.role === "admin" ? "admin" : "client";
  return res.json({ success: true, role: req.user.role, [key]: req.user.account });
});

exports.logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  return res.json({ success: true, message: "Logged out" });
});

exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const Model = req.user.role === "admin" ? Admin : Client;
  const account = await Model.findById(req.user.id).select("+password");
  if (!account || !(await bcrypt.compare(currentPassword, account.password || ""))) {
    return fail(res, 401, "Current password is incorrect");
  }
  account.password = await hashPassword(newPassword);
  await account.save();
  await logAudit(req, "auth.change_password", req.user.role, account._id);
  return res.json({ success: true, message: "Password changed" });
});

/* ---------------- Invitation / reset (one-time tokens, stored hashed) ---------------- */

const consumeToken = async (Model, tokenField, expiresField, token) => {
  if (!token) return null;
  const account = await Model.findOne({
    [tokenField]: hashToken(token),
    [expiresField]: { $gt: new Date() },
  }).select("+password");
  return account;
};

exports.setPassword = asyncHandler(async (req, res) => {
  const { token, newPassword, accountType } = req.body;
  const isAdmin = accountType === "admin";
  const Model = isAdmin ? Admin : Client;
  const field = isAdmin ? "resetTokenHash" : "inviteTokenHash";
  const expField = isAdmin ? "resetExpires" : "inviteExpires";

  let account = await consumeToken(Model, field, expField, token);
  if (!account && !isAdmin) {
    // Invitation links and client reset links both work for clients.
    account = await consumeToken(Client, "resetTokenHash", "resetExpires", token);
  }
  if (!account) return fail(res, 400, "Link is invalid or expired. Request a new one.");

  account.password = await hashPassword(newPassword);
  account[field] = undefined;
  account[expField] = undefined;
  if (!isAdmin) {
    account.resetTokenHash = undefined;
    account.resetExpires = undefined;
    account.status = "Active";
  }
  await account.save();
  await logAudit(req, "auth.set_password", isAdmin ? "Admin" : "Client", account._id);
  return res.json({ success: true, message: "Password set. You can now log in." });
});

exports.forgotPassword = asyncHandler(async (req, res) => {
  const { email, accountType } = req.body;
  const isAdmin = accountType === "admin";
  const Model = isAdmin ? Admin : Client;
  const account = await Model.findOne({ email: String(email).toLowerCase() });
  // Always respond the same way to avoid account enumeration.
  if (account) {
    const { token, hash, expiresAt } = createOneTimeToken(1000 * 60 * 60);
    account.resetTokenHash = hash;
    account.resetExpires = expiresAt;
    await account.save();
    const path = isAdmin ? "/admin/login" : "/client/reset-password";
    const link = `${frontendBase()}${path}?token=${token}`;
    await sendPasswordReset(account, link);
    if (process.env.NODE_ENV !== "production") {
      console.log(`[auth:dev] ${isAdmin ? "admin" : "client"} reset link for ${account.email}: ${link}`);
    }
  }
  return res.json({ success: true, message: "If an account exists for that email, a reset link has been sent." });
});
