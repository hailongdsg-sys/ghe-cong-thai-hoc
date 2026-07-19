import nodemailer from "nodemailer";
import type { QuoteFormValues } from "./validations";

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendQuoteRequestEmail(
  data: Omit<QuoteFormValues, "company">
) {
  const transporter = getTransporter();
  const to = process.env.LEAD_RECIPIENT_EMAIL || process.env.SMTP_USER;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  const subject = `[Yêu cầu tư vấn] ${data.name}${
    data.product ? ` — ${data.product}` : ""
  }`;
  const text = [
    `Họ tên: ${data.name}`,
    `Điện thoại: ${data.phone}`,
    data.email ? `Email: ${data.email}` : null,
    data.product ? `Sản phẩm quan tâm: ${data.product}` : null,
    "",
    "Nội dung:",
    data.message,
  ]
    .filter(Boolean)
    .join("\n");

  if (!transporter || !to || !from) {
    console.info("[quote-form] SMTP not configured, logging lead instead:", {
      to,
      subject,
      text,
    });
    return;
  }

  await transporter.sendMail({ from, to, replyTo: data.email || undefined, subject, text });
}
