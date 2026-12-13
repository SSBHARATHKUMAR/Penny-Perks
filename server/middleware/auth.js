const Admin = require("../models/Admin");
const Client = require("../models/Client");
const { verifyToken, parseCookies, COOKIE_NAME } = require("../utils/security");

const sanitize = (account, role) => {
  if (!account) return null;
  const obj = typeof account.toObject === "function" ? account.toObject() : { ...account };
  delete obj.password;
  delete obj.inviteTokenHash;
  delete obj.resetTokenHash;
  return { ...obj, role };
};

const auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const bearer = header.startsWith("Bearer ") ? header.slice(7) : "";
    const token = bearer || parseCookies(req)[COOKIE_NAME] || "";

    if (!token) {
      return res.status(401).json({ success: false, message: "Authentication token required" });
    }

    const decoded = verifyToken(token);
    const role = decoded.role === "admin" ? "admin" : "client";
    const Model = role === "admin" ? Admin : Client;
    const account = await Model.findById(decoded.id).select("-password -inviteTokenHash -resetTokenHash");

    if (!account) {
      return res.status(401).json({ success: false, message: "Account is not active" });
    }
    if (role === "client" && account.status === "Disabled") {
      return res.status(401).json({ success: false, message: "Account is not active" });
    }
    if (role === "admin" && account.isActive === false) {
      return res.status(401).json({ success: false, message: "Account is not active" });
    }

    req.user = { id: account._id, role, account: sanitize(account, role) };
    return next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: "Insufficient permissions" });
  }
  return next();
};

// Export the middleware directly AND as named props so both
// `require("../middleware/auth")` and destructuring work.
module.exports = auth;
module.exports.auth = auth;
module.exports.authorize = authorize;
module.exports.sanitize = sanitize;
