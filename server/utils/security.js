const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const COOKIE_NAME = "pp_token";

const getSecret = () => {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET is not set");
  }
  return "development-only-secret-change-me";
};

const signToken = (payload, expiresIn) =>
  jwt.sign(payload, getSecret(), {
    expiresIn: expiresIn || process.env.JWT_EXPIRES_IN || "7d",
  });

const verifyToken = (token) => jwt.verify(token, getSecret());

const hashPassword = (password) => bcrypt.hash(password, 12);

// One-time tokens (invitation / password reset) are only stored hashed.
const createOneTimeToken = (ttlMs = 1000 * 60 * 60 * 48) => {
  const token = crypto.randomBytes(32).toString("hex");
  return {
    token,
    hash: crypto.createHash("sha256").update(token).digest("hex"),
    expiresAt: new Date(Date.now() + ttlMs),
  };
};

const hashToken = (token) =>
  crypto.createHash("sha256").update(String(token)).digest("hex");

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
});

const setAuthCookie = (res, token) => res.cookie(COOKIE_NAME, token, cookieOptions());
const clearAuthCookie = (res) => res.clearCookie(COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });

const parseCookies = (req) => {
  if (req.cookies) return req.cookies;
  const out = {};
  (req.headers.cookie || "").split(";").forEach((part) => {
    const i = part.indexOf("=");
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
};

module.exports = {
  COOKIE_NAME,
  signToken,
  verifyToken,
  hashPassword,
  createOneTimeToken,
  hashToken,
  setAuthCookie,
  clearAuthCookie,
  parseCookies,
};
