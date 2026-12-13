const express = require("express");
const { body } = require("express-validator");
const { auth, authorize } = require("../middleware/auth");
const validate = require("../middleware/validate");
const upload = require("../middleware/upload");
const {
  createApplication,
  getApplications,
  getApplication,
  updateStatus,
  deleteApplication,
  downloadResume,
} = require("../controllers/internshipController");

const router = express.Router();
const adminOnly = [auth, authorize("admin")];

router.post(
  "/",
  upload.single("resume"),
  [
    body("fullName").trim().notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  ],
  validate,
  createApplication
);

router.get("/", ...adminOnly, getApplications);
router.get("/:id/resume", ...adminOnly, downloadResume);
router.get("/:id", ...adminOnly, getApplication);
router.patch(
  "/:id/status",
  ...adminOnly,
  [body("status").optional().isIn(["Applied", "Reviewed", "Shortlisted", "Interviewing", "Selected", "Rejected", "Withdrawn"])],
  validate,
  updateStatus
);
router.put("/:id/status", ...adminOnly, updateStatus);
router.delete("/:id", ...adminOnly, deleteApplication);

module.exports = router;
