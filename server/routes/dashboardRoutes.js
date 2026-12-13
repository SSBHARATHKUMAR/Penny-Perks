const express = require("express");
const { auth, authorize } = require("../middleware/auth");
const { adminDashboard, clientDashboard } = require("../controllers/dashboardController");

const router = express.Router();

router.get("/admin", auth, authorize("admin"), adminDashboard);
router.get("/client", auth, authorize("client"), clientDashboard);
router.get("/", auth, (req, res) =>
  req.user.role === "admin" ? adminDashboard(req, res) : clientDashboard(req, res)
);

module.exports = router;
