import nodemailer from "nodemailer";

// Created once on first use so process.env is fully loaded
let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("SMTP_USER and SMTP_PASS are missing from .env");
  }

  transporter = nodemailer.createTransport({
    host:   process.env.SMTP_HOST || "smtp.gmail.com",
    port:   Number(process.env.SMTP_PORT) || 587,
    secure: false, // port 587 uses STARTTLS (not SSL)
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS, // must be a Gmail App Password, NOT your login password
    },
  });

  return transporter;
};

export const sendEmail = async ({ to, subject, html }) => {
  const t = getTransporter();
  await t.sendMail({
    from:    `"AlHuda Academy" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
};
