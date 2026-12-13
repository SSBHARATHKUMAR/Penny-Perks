const nodemailer = require("nodemailer");

const createTransport = () => {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
  });
};

/**
 * Graceful fallback: without SMTP credentials the email is logged
 * (development only) and reported as skipped — never throws to callers.
 */
const sendEmail = async ({ to, subject, text, html }) => {
  if (!to) return { skipped: true };
  const transporter = createTransport();
  if (!transporter) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[email:dev-fallback] to=${to} subject="${subject}"`);
    }
    return { skipped: true };
  }
  return transporter.sendMail({
    from: process.env.MAIL_FROM || "Penny Perks <hello@pennyperks.in>",
    to,
    subject,
    text,
    html,
  });
};

const wrap = (heading, bodyHtml) => `
  <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#111">
    <p style="font-size:20px;font-weight:700">Penny Perks</p>
    <h1 style="font-size:22px">${heading}</h1>
    ${bodyHtml}
    <p style="color:#666;font-size:13px">Penny Perks · pennyperks.in</p>
  </div>`;

const sendApplicationReceived = (app) =>
  sendEmail({
    to: app.email,
    subject: "Your Penny Perks application was received",
    text: `Hi ${app.fullName}, we received your application (${app.applicationId}). We will review it and get back to you.`,
    html: wrap("Application received", `<p>Hi ${app.fullName},</p><p>We received your application <strong>${app.applicationId}</strong>. We will review it and get back to you.</p>`),
  }).catch(() => ({ skipped: true }));

const sendPricingReceived = (r) =>
  sendEmail({
    to: r.email,
    subject: "Your Penny Perks request was received",
    text: `Hi ${r.name}, we received your request (${r.requestId}). Our team will review it and reply soon.`,
    html: wrap("Request received", `<p>Hi ${r.name},</p><p>We received your request <strong>${r.requestId}</strong>. Our team will review it and reply soon.</p>`),
  }).catch(() => ({ skipped: true }));

const sendPricingDecision = (r, approved) =>
  sendEmail({
    to: r.email,
    subject: approved ? "Your Penny Perks request was approved" : "Update on your Penny Perks request",
    text: approved
      ? `Hi ${r.name}, your request was approved. You will receive a separate invitation to set up your client account.`
      : `Hi ${r.name}, we could not approve your request at this time. Reply to this email if you would like to discuss.`,
    html: wrap(
      approved ? "Request approved" : "Request update",
      approved
        ? `<p>Hi ${r.name},</p><p>Your request was approved. You will receive a separate invitation email to set up your client account password.</p>`
        : `<p>Hi ${r.name},</p><p>We could not approve your request at this time. Reply to this email if you would like to discuss.</p>`
    ),
  }).catch(() => ({ skipped: true }));

const sendClientInvitation = (client, inviteLink) =>
  sendEmail({
    to: client.email,
    subject: "Set up your Penny Perks client account",
    text: `Hi ${client.name}, your Penny Perks client account is ready. Set your password here (link expires soon): ${inviteLink}`,
    html: wrap(
      "Your client account is ready",
      `<p>Hi ${client.name},</p><p>Your Penny Perks client account has been created. Set your password using the secure link below. It expires in 48 hours.</p><p><a href="${inviteLink}">Set your password</a></p><p>If you did not expect this, you can ignore this email.</p>`
    ),
  }).catch(() => ({ skipped: true }));

const sendPasswordReset = (account, resetLink) =>
  sendEmail({
    to: account.email,
    subject: "Reset your Penny Perks password",
    text: `Hi ${account.name}, reset your password here (link expires in 1 hour): ${resetLink}`,
    html: wrap("Password reset", `<p>Hi ${account.name},</p><p><a href="${resetLink}">Reset your password</a> — this link expires in 1 hour.</p>`),
  }).catch(() => ({ skipped: true }));

const sendProjectUpdate = (client, project) =>
  sendEmail({
    to: client.email,
    subject: `Project update: ${project.name}`,
    text: `Hi ${client.name}, your project "${project.name}" was updated. Status: ${project.status}, progress: ${project.progress}%. Log in to your dashboard for details.`,
    html: wrap("Project update", `<p>Hi ${client.name},</p><p>Your project <strong>${project.name}</strong> is now <strong>${project.status}</strong> (${project.progress}% complete). Log in to your dashboard for details.</p>`),
  }).catch(() => ({ skipped: true }));

module.exports = {
  sendEmail,
  sendApplicationReceived,
  sendPricingReceived,
  sendPricingDecision,
  sendClientInvitation,
  sendPasswordReset,
  sendProjectUpdate,
};
