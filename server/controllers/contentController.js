const { TeamMember, Post, JobOpening } = require("../models/Content");
const asyncHandler = require("../utils/asyncHandler");
const { logAudit } = require("../utils/notify");

const CRUD = (Model, label, sortable = "order") => ({
  listPublic: asyncHandler(async (req, res) => {
    const items = await Model.find({ isPublished: true }).sort({ [sortable]: 1, createdAt: -1 });
    return res.json({ success: true, items });
  }),
  listAdmin: asyncHandler(async (req, res) => {
    const items = await Model.find().sort({ [sortable]: 1, createdAt: -1 });
    return res.json({ success: true, items });
  }),
  create: asyncHandler(async (req, res) => {
    const item = await Model.create(req.body);
    await logAudit(req, `${label}.create`, label, item._id);
    return res.status(201).json({ success: true, item });
  }),
  update: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: `${label} not found` });
    await logAudit(req, `${label}.update`, label, item._id);
    return res.json({ success: true, item });
  }),
  remove: asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: `${label} not found` });
    await logAudit(req, `${label}.delete`, label, item._id);
    return res.json({ success: true, message: `${label} deleted` });
  }),
});

const team = CRUD(TeamMember, "TeamMember");
const jobs = CRUD(JobOpening, "JobOpening");

/* Posts: published-first public API with slug lookup */
const listPostsPublic = asyncHandler(async (req, res) => {
  const filter = { status: "Published" };
  if (req.query.type) filter.type = req.query.type;
  const posts = await Post.find(filter).sort({ publishedAt: -1, createdAt: -1 });
  return res.json({ success: true, posts });
});

const getPostPublic = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug, status: "Published" });
  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  return res.json({ success: true, post });
});

const listPostsAdmin = asyncHandler(async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  return res.json({ success: true, posts });
});
const createPost = asyncHandler(async (req, res) => {
  const body = { ...req.body };
  if (body.status === "Published" && !body.publishedAt) body.publishedAt = new Date();
  const post = await Post.create(body);
  await logAudit(req, "Post.create", "Post", post._id);
  return res.status(201).json({ success: true, post });
});
const updatePost = asyncHandler(async (req, res) => {
  const body = { ...req.body };
  if (body.status === "Published" && !body.publishedAt) body.publishedAt = new Date();
  const post = await Post.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  await logAudit(req, "Post.update", "Post", post._id);
  return res.json({ success: true, post });
});
const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ success: false, message: "Post not found" });
  await logAudit(req, "Post.delete", "Post", post._id);
  return res.json({ success: true, message: "Post deleted" });
});

module.exports = {
  team,
  jobs,
  posts: {
    listPublic: listPostsPublic,
    getPublic: getPostPublic,
    listAdmin: listPostsAdmin,
    create: createPost,
    update: updatePost,
    remove: deletePost,
  },
};
