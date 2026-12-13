const express = require("express");
const { body } = require("express-validator");
const { auth, authorize } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { team, jobs, posts } = require("../controllers/contentController");

const router = express.Router();
const adminOnly = [auth, authorize("admin")];

const mountCrud = (base, ctrl, nameRules) => {
  router.get(`/${base}`, ctrl.listPublic);
  router.get(`/admin/${base}`, ...adminOnly, ctrl.listAdmin);
  router.post(`/admin/${base}`, ...adminOnly, nameRules, validate, ctrl.create);
  router.patch(`/admin/${base}/:id`, ...adminOnly, ctrl.update);
  router.delete(`/admin/${base}/:id`, ...adminOnly, ctrl.remove);
};

mountCrud("team", team, [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("designation").trim().notEmpty().withMessage("Designation is required"),
]);
mountCrud("jobs", jobs, [body("title").trim().notEmpty().withMessage("Title is required")]);

// Posts (news/blog CMS)
router.get("/posts", posts.listPublic);
router.get("/posts/:slug", posts.getPublic);
router.get("/admin/posts", ...adminOnly, posts.listAdmin);
router.post(
  "/admin/posts",
  ...adminOnly,
  [
    body("slug").trim().notEmpty().withMessage("Slug is required"),
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("type").isIn(["News", "Blog"]).withMessage("Type must be News or Blog"),
  ],
  validate,
  posts.create
);
router.patch("/admin/posts/:id", ...adminOnly, posts.update);
router.delete("/admin/posts/:id", ...adminOnly, posts.remove);

module.exports = router;
