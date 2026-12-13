const Client = require("../models/Client");
const Project = require("../models/Project");
const Internship = require("../models/Internship");
const PricingRequest = require("../models/PricingRequest");
const Notification = require("../models/Notification");
const asyncHandler = require("../utils/asyncHandler");

/* GET /api/dashboard/admin */
exports.adminDashboard = asyncHandler(async (req, res) => {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [
    totalClients, activeClients, totalProjects, activeProjects,
    newInternships, pendingPricing, approvedPricing, rejectedPricing,
    recentInternships, recentPricing, recentProjects, recentNotifications,
    projectMoney,
  ] = await Promise.all([
    Client.countDocuments(),
    Client.countDocuments({ status: "Active" }),
    Project.countDocuments(),
    Project.countDocuments({ status: "Active" }),
    Internship.countDocuments({ createdAt: { $gte: since } }),
    PricingRequest.countDocuments({ status: "Pending" }),
    PricingRequest.countDocuments({ status: "Approved" }),
    PricingRequest.countDocuments({ status: "Rejected" }),
    Internship.find().sort({ createdAt: -1 }).limit(5),
    PricingRequest.find().sort({ createdAt: -1 }).limit(5),
    Project.find().sort({ createdAt: -1 }).limit(5).populate("client", "name company"),
    Notification.find({ recipientType: "Admin" }).sort({ createdAt: -1 }).limit(8),
    Project.aggregate([
      { $group: { _id: null, budgetTotal: { $sum: "$budget" }, paidTotal: { $sum: "$amountPaid" } } },
    ]),
  ]);

  const money = projectMoney[0] || { budgetTotal: 0, paidTotal: 0 };

  return res.json({
    success: true,
    stats: {
      totalClients,
      activeClients,
      totalProjects,
      activeProjects,
      newInternships30d: newInternships,
      pendingPricingRequests: pendingPricing,
      approvedPricingRequests: approvedPricing,
      rejectedPricingRequests: rejectedPricing,
      // Revenue is only reported from actual project payment records.
      recordedBudgetTotal: money.budgetTotal,
      recordedPaidTotal: money.paidTotal,
      revenueBasis: "project payment records",
    },
    recent: {
      internships: recentInternships,
      pricingRequests: recentPricing,
      projects: recentProjects,
      notifications: recentNotifications,
    },
  });
});

/* GET /api/dashboard/client — strictly the caller's own data */
exports.clientDashboard = asyncHandler(async (req, res) => {
  const clientId = req.user.id;
  const client = await Client.findById(clientId);
  const projects = await Project.find({ client: clientId }).sort({ createdAt: -1 });

  const now = new Date();
  const upcomingMilestones = projects
    .flatMap((p) =>
      (p.milestones || [])
        .filter((m) => m.status !== "Completed" && (!m.dueDate || m.dueDate >= now))
        .map((m) => ({
          title: m.title,
          dueDate: m.dueDate,
          status: m.status,
          projectId: p._id,
          projectName: p.name,
        }))
    )
    .sort((a, b) => new Date(a.dueDate || 8640000000000000) - new Date(b.dueDate || 8640000000000000))
    .slice(0, 10);

  const avgProgress = projects.length
    ? Math.round(projects.reduce((s, p) => s + (p.progress || 0), 0) / projects.length)
    : 0;

  const notifications = await Notification.find({ recipientType: "Client", client: clientId })
    .sort({ createdAt: -1 })
    .limit(10);

  const safeProjects = projects.map((p) => {
    const o = p.toObject();
    delete o.internalNotes;
    return o;
  });

  return res.json({
    success: true,
    client,
    stats: {
      totalProjects: projects.length,
      activeProjects: projects.filter((p) => p.status === "Active").length,
      completedProjects: projects.filter((p) => p.status === "Completed").length,
      averageProgress: avgProgress,
      budgetTotal: projects.reduce((s, p) => s + (p.budget || 0), 0),
      amountPaidTotal: projects.reduce((s, p) => s + (p.amountPaid || 0), 0),
      unpaidProjects: projects.filter((p) => ["Unpaid", "Partial", "Overdue"].includes(p.paymentStatus)).length,
    },
    projects: safeProjects,
    upcomingMilestones,
    notifications,
  });
});
