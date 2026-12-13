const express = require("express");
const { body } = require("express-validator");
const { auth, authorize } = require("../middleware/auth");
const validate = require("../middleware/validate");
const {
  listClients,
  getMe,
  updateMe,
  getClient,
  updateClient,
  updateClientStatus,
} = require("../controllers/clientController");

const router = express.Router();

// Client self-service (must be registered before /:id)
router.get("/me", auth, authorize("client"), getMe);
router.patch("/me", auth, authorize("client"), updateMe);

// Admin management
router.get("/", auth, authorize("admin"), listClients);
router.get("/:id", auth, getClient); // controller enforces self-access for clients
router.patch(
  "/:id",
  auth,
  authorize("admin"),
  [body("email").optional().isEmail().withMessage("A valid email is required")],
  validate,
  updateClient
);
router.patch(
  "/:id/status",
  auth,
  authorize("admin"),
  [body("status").isIn(["Invited", "Active", "Disabled"]).withMessage("Invalid status")],
  validate,
  updateClientStatus
);

module.exports = router;
