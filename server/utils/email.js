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
const CONTACT_EMAILS = {
  general: "help@pennyperks.in",
  careers: "hr@pennyperks.in",
};

/** Required public inbox routing: general/project/support → help@, careers → hr@. */
const generalInbox = () => process.env.GENERAL_INBOX_EMAIL || CONTACT_EMAILS.general;
const careersInbox = () => process.env.CAREERS_INBOX_EMAIL || CONTACT_EMAILS.careers;
const mailFrom = () => process.env.MAIL_FROM || `Penny Perks <${CONTACT_EMAILS.general}>`;

const sendEmail = async ({ to, subject, text, html, replyTo }) => {
  if (!to) return { skipped: true };
  const transporter = createTransport();
  if (!transporter) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[email:dev-fallback] to=${to} subject="${subject}"`);
    }
    return { skipped: true };
  }
  return transporter.sendMail({
    from: mailFrom(),
    to,
    replyTo,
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
    replyTo: careersInbox(),
    subject: "Your Penny Perks application was received",
    text: `Hi ${app.fullName}, we received your application (${app.applicationId}). We will review it and get back to you.`,
    html: wrap("Application received", `<p>Hi ${app.fullName},</p><p>We received your application <strong>${app.applicationId}</strong>. We will review it and get back to you.</p>`),
  }).catch(() => ({ skipped: true }));

/* Internal copy so the hr@ inbox receives every careers application. */
const sendApplicationAdminNotice = (app) =>
  sendEmail({
    to: careersInbox(),
    replyTo: app.email,
    subject: `New internship application — ${app.fullName}${app.position || app.internshipRole ? ` (${app.position || app.internshipRole})` : ""}`,
    text: `${app.fullName} <${app.email}> applied${app.position || app.internshipRole ? ` for ${app.position || app.internshipRole}` : ""}. Reference: ${app.applicationId}. Review in the admin dashboard.`,
    html: wrap(
      "New internship application",
      `<p><strong>${app.fullName}</strong> (${app.email}) applied${app.position || app.internshipRole ? ` for <strong>${app.position || app.internshipRole}</strong>` : ""}.</p><p>Reference: <strong>${app.applicationId}</strong>. Review and download the resume from the admin dashboard.</p>`
    ),
  }).catch(() => ({ skipped: true }));

const sendPricingReceived = (r) =>
  sendEmail({
    to: r.email,
    replyTo: generalInbox(),
    subject: "Your Penny Perks request was received",
    text: `Hi ${r.name}, we received your request (${r.requestId}). Our team will review it and reply soon.`,
    html: wrap("Request received", `<p>Hi ${r.name},</p><p>We received your request <strong>${r.requestId}</strong>. Our team will review it and reply soon.</p>`),
  }).catch(() => ({ skipped: true }));

/* Internal copy so the help@ inbox receives every demo / pricing / project request. */
const sendPricingAdminNotice = (r) =>
  sendEmail({
    to: generalInbox(),
    replyTo: r.email,
    subject: `New ${r.source === "demo" ? "demo request" : r.source === "lms-early-access" ? "LMS early-access request" : "project request"} — ${r.name}${r.company ? ` (${r.company})` : ""}`,
    text: `${r.name} <${r.email}>${r.phone ? ` · ${r.phone}` : ""} submitted a request${r.projectType ? ` for ${r.projectType}` : ""}. Source: ${r.source || "pricing"}. Reference: ${r.requestId}.`,
    html: wrap(
      "New request",
      `<p><strong>${r.name}</strong> (${r.email}${r.phone ? ` · ${r.phone}` : ""}) submitted a request${r.projectType ? ` for <strong>${r.projectType}</strong>` : ""}.</p><p>Source: ${r.source || "pricing"}. Reference: <strong>${r.requestId}</strong>.</p>${r.description ? `<p>${r.description}</p>` : ""}<p>Review it in the admin dashboard.</p>`
    ),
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
  generalInbox,
  careersInbox,
  sendApplicationReceived,
  sendApplicationAdminNotice,
  sendPricingReceived,
  sendPricingAdminNotice,
  sendPricingDecision,
  sendClientInvitation,
  sendPasswordReset,
  sendProjectUpdate,
};
