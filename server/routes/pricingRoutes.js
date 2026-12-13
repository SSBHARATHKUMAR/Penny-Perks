const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/auth");

const {

  createRequest,
  getRequests,

  approveRequest,
  rejectRequest

} =
require(
"../controllers/pricingController"
);

/* Public */

router.post(
  "/",
  createRequest
);

/* Admin */

router.get(
  "/",
  auth,
  getRequests
);

router.put(
  "/:id/approve",
  auth,
  approveRequest
);

router.put(
  "/:id/reject",
  auth,
  rejectRequest
);

module.exports = router;