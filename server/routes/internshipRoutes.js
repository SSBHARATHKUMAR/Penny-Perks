const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/auth");

const {
  createApplication,
  getApplications,
  getApplication,
  updateStatus,
  deleteApplication
} =
require(
"../controllers/internshipController"
);

/* Public */

router.post(
  "/",
  createApplication
);

/* Admin */

router.get(
  "/",
  auth,
  getApplications
);

router.get(
  "/:id",
  auth,
  getApplication
);

router.put(
  "/:id/status",
  auth,
  updateStatus
);

router.delete(
  "/:id",
  auth,
  deleteApplication
);

module.exports = router;