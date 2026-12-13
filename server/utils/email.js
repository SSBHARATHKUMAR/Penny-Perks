const nodemailer = require("nodemailer");

const createTransport = () => {
  if (!process.env.SMTP_HOST) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransport();

  if (!transporter) {
    console.log(`Email skipped for ${to}: ${subject}`);
    return { skipped: true };
  }

  return transporter.sendMail({
    from: process.env.MAIL_FROM || "Penny Perks <hello@pennyperks.com>",
    to,
    subject,
    html
  });
};

module.exports = { sendEmail };
