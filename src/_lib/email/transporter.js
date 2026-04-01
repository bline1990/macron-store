import "server-only";
import nodemailer from "nodemailer";

function must(v, name) {
  if (!v) throw new Error(`Missing env: ${name}`);
}

export const transporter = (() => {
  must(process.env.SMTP_HOST, "SMTP_HOST");
  must(process.env.SMTP_PORT, "SMTP_PORT");
  must(process.env.SMTP_USER, "SMTP_USER");
  must(process.env.SMTP_PASS, "SMTP_PASS");

  const port = Number(process.env.SMTP_PORT);
  const secure = String(process.env.SMTP_SECURE || "false") === "true";

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure, // true za 465, false za 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
})();
