const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Client = require("../models/Client");

const auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : header;

    if (!token) {
      return res.status(401).json({ success: false, message: "Authentication token required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "development-secret");
    const Model = decoded.role === "admin" ? Admin : Client;
    const account = await Model.findById(decoded.id).select("-password");

    if (!account || account.status === "Disabled") {
      return res.status(401).json({ success: false, message: "Account is not active" });
    }

    req.user = {
      id: account._id,
      role: decoded.role,
      account
    };

    next();
  } catch (err) {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Insufficient permissions" });
  }
  next();
};

module.exports = { auth, authorize };
