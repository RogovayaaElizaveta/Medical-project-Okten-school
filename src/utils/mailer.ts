import nodemailer from 'nodemailer';
import { env } from '../config/env';

/**
 * SMTP transporter
 */
const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465, // true для 465, false для 587
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

/**
 * Send email
 * Errors are logged but do not break application flow
 */
export async function sendMail(
  to: string,
  subject: string,
  text: string
): Promise<void> {
  try {
    await transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject,
      text,
    });
  } catch (error) {
    // ❗ SMTP помилки не повинні ламати API
    console.error('❌ Failed to send email:', error);
  }
}
