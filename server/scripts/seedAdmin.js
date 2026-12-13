/**
 * Creates/updates the first admin from ADMIN_EMAIL + ADMIN_PASSWORD in server/.env.
 * Usage (from server/):  npm run seed:admin
 * Never pass secrets as command-line arguments (they appear in shell history).
 */
require("dotenv").config();
const Admin = require("../models/Admin");
const connectDB = require("../config/db");
const { hashPassword } = require("../utils/security");

(async () => {
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || password.length < 8) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) in server/.env first.");
    process.exit(1);
  }
  await connectDB();
  const hashed = await hashPassword(password);
  const admin = await Admin.findOneAndUpdate(
    { email },
    { name: process.env.ADMIN_NAME || "Penny Perks Admin", email, password: hashed, isActive: true },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  console.log(`Admin ready: ${admin.email}`);
  process.exit(0);
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
