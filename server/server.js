require("dotenv").config();

const compression = require("compression");
const cors = require("cors");
const express = require("express");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const clientRoutes = require("./routes/clientRoutes");
const contentRoutes = require("./routes/contentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const internshipRoutes = require("./routes/internshipRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const pricingRoutes = require("./routes/pricingRoutes");
const projectRoutes = require("./routes/projectRoutes");
const { errorHandler, notFound } = require("./middleware/error");

const app = express();

// --- Environment sanity (warn loudly in production, never print secret values) ---
if (process.env.NODE_ENV === "production") {
  ["MONGO_URI", "JWT_SECRET", "CLIENT_URL"].forEach((key) => {
    if (!process.env[key]) console.error(`[config] WARNING: ${key} is not set in production`);
  });
}

const allowedOrigins = (process.env.CLIENT_URL || "http://127.0.0.1:5173,http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.set("trust proxy", 1);
app.use(helmet());
app.use(compression());
app.use(mongoSanitize());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("CORS: origin not allowed"));
    },
    credentials: true,
  })
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
    // Session checks (GET /me) run on every page load — only throttle credential endpoints.
    skip: (req) => req.method === "GET",
    message: { success: false, message: "Too many authentication attempts. Try again later." },
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    company: "Penny Perks",
    message: "Penny Perks API Running Successfully",
    version: "1.0.0",
  });
});
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    database: require("mongoose").connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/projects", projectRoutes);

app.use(notFound);
app.use(errorHandler);

// Only connect + listen when run directly (so tests can import the app).
if (require.main === module) {
  connectDB().finally(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Penny Perks API running on port ${PORT}`);
    });
  });
}

module.exports = app;
