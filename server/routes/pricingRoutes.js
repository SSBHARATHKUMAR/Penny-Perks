const express = require("express");
const { body } = require("express-validator");
const { auth, authorize } = require("../middleware/auth");
const validate = require("../middleware/validate");
const upload = require("../middleware/upload");
const {
  createRequest,
  getRequests,
  getRequest,
  approveRequest,
  rejectRequest,
} = require("../controllers/pricingController");

const router = express.Router();
const adminOnly = [auth, authorize("admin")];

router.post(
  "/",
  upload.single("file"),
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
  ],
  validate,
  createRequest
);

router.get("/", ...adminOnly, getRequests);
router.get("/:id", ...adminOnly, getRequest);
router.patch("/:id/approve", ...adminOnly, approveRequest);
router.post("/:id/approve", ...adminOnly, approveRequest);
router.put("/:id/approve", ...adminOnly, approveRequest);
router.patch("/:id/reject", ...adminOnly, rejectRequest);
router.post("/:id/reject", ...adminOnly, rejectRequest);
router.put("/:id/reject", ...adminOnly, rejectRequest);

module.exports = router;
