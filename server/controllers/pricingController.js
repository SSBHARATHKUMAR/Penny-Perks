const PricingRequest = require("../models/PricingRequest");
const Client = require("../models/Client");
const asyncHandler = require("../utils/asyncHandler");
const { createId } = require("../utils/id");
const { createOneTimeToken } = require("../utils/security");
const { uploadBuffer } = require("../utils/cloudinary");
const { notify, logAudit } = require("../utils/notify");
const { sendPricingReceived, sendPricingAdminNotice, sendPricingDecision, sendClientInvitation } = require("../utils/email");

const frontendBase = () =>
  (process.env.CLIENT_URL || "http://127.0.0.1:5173").split(",")[0].trim();

/* POST /api/pricing (public: pricing requests, demo requests, LMS early access) */
exports.createRequest = asyncHandler(async (req, res) => {
  const b = req.body || {};
  let fileUrl = "";
  if (req.file) {
    const uploaded = await uploadBuffer(req.file, "penny-perks/requests").catch(() => null);
    fileUrl = uploaded?.url || "";
  }
  const request = await PricingRequest.create({
    requestId: createId("PPRQ"),
    name: b.name,
    email: String(b.email).toLowerCase(),
    phone: b.phone,
    company: b.company || b.institution,
    businessType: b.businessType,
    city: b.city,
    projectType: b.projectType || b.productInterest,
    budget: b.budget,
    description: b.description,
    message: b.message || b.description,
    source: b.source || "pricing",
    fileUrl,
    status: "Pending",
  });

  await notify({
    recipientType: "Admin",
    type: "pricing_request",
    title: "New pricing / demo request",
    message: `${request.name} (${request.company || "—"}) — ${request.projectType || request.source}`,
    link: "/admin/dashboard",
  });
  await sendPricingReceived(request);
  await sendPricingAdminNotice(request);
  await logAudit(req, "pricing.create", "PricingRequest", request._id);
  return res.status(201).json({ success: true, request });
});

/* GET /api/pricing (admin) */
exports.getRequests = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  const requests = await PricingRequest.find(filter).sort({ createdAt: -1 });
  return res.json({ success: true, requests });
});

exports.getRequest = asyncHandler(async (req, res) => {
  const request = await PricingRequest.findById(req.params.id);
  if (!request) return res.status(404).json({ success: false, message: "Request not found" });
  return res.json({ success: true, request });
});

/**
 * Approve: idempotent. Creates (or links) exactly one client account,
 * issues a hashed one-time invitation token, emails the secure link.
 * No plaintext password is ever generated or returned in the API response.
 */
exports.approveRequest = asyncHandler(async (req, res) => {
  const request = await PricingRequest.findById(req.params.id);
  if (!request) return res.status(404).json({ success: false, message: "Request not found" });
  if (request.status === "Rejected") {
    return res.status(400).json({ success: false, message: "This request was rejected and cannot be approved" });
  }

  let client = request.approvedClient
    ? await Client.findById(request.approvedClient)
    : await Client.findOne({ email: request.email });

  const alreadyApproved = request.status === "Approved" && client;

  if (alreadyApproved && typeof req.body?.adminNotes === "string") {
    request.adminNotes = req.body.adminNotes;
    await request.save();
  }

  if (!alreadyApproved) {
    if (!client) {
      client = await Client.create({
        clientId: createId("PPCLI"),
        name: request.name,
        email: request.email,
        company: request.company,
        phone: request.phone,
        status: "Invited",
        pricingRequest: request._id,
      });
    }
    // Fresh one-time invitation (hashed at rest; plaintext only goes into the email link).
    const { token, hash, expiresAt } = createOneTimeToken(1000 * 60 * 60 * 48);
    client.inviteTokenHash = hash;
    client.inviteExpires = expiresAt;
    client.pricingRequest = request._id;
    await client.save();

    request.status = "Approved";
    request.approvedClient = client._id;
    request.decidedAt = new Date();
    request.decidedBy = req.user.id;
    if (typeof req.body?.adminNotes === "string") request.adminNotes = req.body.adminNotes;
    await request.save();

    const inviteLink = `${frontendBase()}/client/set-password?token=${token}`;
    await sendClientInvitation(client, inviteLink);
    if (process.env.NODE_ENV !== "production") {
      console.log(`[pricing:dev] client invitation for ${client.email}: ${inviteLink}`);
    }
    await notify({
      recipientType: "Client",
      client: client._id,
      type: "request_approved",
      title: "Your request was approved",
      message: "Your Penny Perks client account is ready. Check your email to set your password.",
      link: "/client/login",
    });
    await sendPricingDecision(request, true);
    await logAudit(req, "pricing.approve", "PricingRequest", request._id, { clientId: client._id });
  }

  return res.json({
    success: true,
    message: alreadyApproved ? "Request already approved; existing client account linked" : "Request approved and client invitation sent",
    request,
    client,
  });
});

/* PATCH|PUT /api/pricing/:id/reject (admin) */
exports.rejectRequest = asyncHandler(async (req, res) => {
  const request = await PricingRequest.findById(req.params.id);
  if (!request) return res.status(404).json({ success: false, message: "Request not found" });
  if (request.status === "Approved") {
    return res.status(400).json({ success: false, message: "An approved request cannot be rejected" });
  }
  request.status = "Rejected";
  request.decidedAt = new Date();
  request.decidedBy = req.user.id;
  if (typeof req.body?.adminNotes === "string") request.adminNotes = req.body.adminNotes;
  await request.save();
  await notify({
    recipientType: "Admin",
    type: "pricing_rejected",
    title: "Pricing request rejected",
    message: `${request.name} (${request.requestId})`,
    link: "/admin/dashboard",
  });
  await sendPricingDecision(request, false);
  await logAudit(req, "pricing.reject", "PricingRequest", request._id);
  return res.json({ success: true, request });
});
