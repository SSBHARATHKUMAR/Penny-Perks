const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const auth = require("../middleware/auth");
const {
  loginAdmin,
  loginClient,
  me,
  logout,
  changePassword,
  setPassword,
  forgotPassword,
} = require("../controllers/authController");

const router = express.Router();

const emailRules = [body("email").isEmail().withMessage("A valid email is required").normalizeEmail()];
const passwordRules = [
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
];

router.post("/admin/login", [...emailRules, ...passwordRules, validate], loginAdmin);
router.post("/client/login", [...emailRules, ...passwordRules, validate], loginClient);
router.post("/login", [...emailRules, ...passwordRules, validate], loginAdmin); // legacy alias
router.post("/logout", logout);
router.get("/me", auth, me);
router.post(
  "/change-password",
  auth,
  [
    body("currentPassword").notEmpty().withMessage("Current password is required"),
    body("newPassword").isLength({ min: 8 }).withMessage("New password must be at least 8 characters"),
  ],
  validate,
  changePassword
);
router.post(
  "/set-password",
  [body("token").notEmpty().withMessage("Token is required"), body("newPassword").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")],
  validate,
  setPassword
);
router.post("/forgot-password", [...emailRules, validate], forgotPassword);

module.exports = router;
