const express = require("express");
const { body } = require("express-validator");
const { auth, authorize } = require("../middleware/auth");
const validate = require("../middleware/validate");
const {
  createProject,
  listProjects,
  getProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const router = express.Router();

router.post(
  "/",
  auth,
  authorize("admin"),
  [
    body("client").notEmpty().withMessage("Client is required"),
    body("name").trim().notEmpty().withMessage("Project name is required"),
    body("progress").optional().isFloat({ min: 0, max: 100 }),
    body("status").optional().isIn(["Planned", "Active", "OnHold", "Completed", "Cancelled"]),
    body("paymentStatus").optional().isIn(["NotApplicable", "Unpaid", "Partial", "Paid", "Overdue"]),
  ],
  validate,
  createProject
);

router.get("/", auth, listProjects); // controller scopes clients to their own projects
router.get("/:id", auth, getProject);

router.patch(
  "/:id",
  auth,
  authorize("admin"),
  [
    body("progress").optional().isFloat({ min: 0, max: 100 }),
    body("status").optional().isIn(["Planned", "Active", "OnHold", "Completed", "Cancelled"]),
    body("paymentStatus").optional().isIn(["NotApplicable", "Unpaid", "Partial", "Paid", "Overdue"]),
  ],
  validate,
  updateProject
);
router.delete("/:id", auth, authorize("admin"), deleteProject);

module.exports = router;
