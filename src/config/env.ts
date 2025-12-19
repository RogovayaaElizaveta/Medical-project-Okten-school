import dotenv from 'dotenv';

dotenv.config();

/**
 * Get required env variable
 */
function required(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(` Environment variable ${key} is required`);
  }
  return value;
}

export const env = {
  /* ================= APP ================= */
  PORT: Number(process.env.PORT ?? 3000),
  NODE_ENV: process.env.NODE_ENV ?? 'development',

  /* ================= DATABASE ================= */
  DATABASE_URL: required('DATABASE_URL'),

  /* ================= JWT ================= */
  JWT_ACCESS_SECRET: required('JWT_ACCESS_SECRET'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET'),
  JWT_RESET_SECRET: required('JWT_RESET_SECRET'),

  ACCESS_TOKEN_EXPIRES_IN: process.env.ACCESS_TOKEN_EXPIRES_IN ?? '15m',
  REFRESH_TOKEN_EXPIRES_IN: process.env.REFRESH_TOKEN_EXPIRES_IN ?? '7d',
  RESET_TOKEN_EXPIRES_IN: process.env.RESET_TOKEN_EXPIRES_IN ?? '15m',

  /* ================= EMAIL (PASSWORD RESET) ================= */
  SMTP_HOST: required('SMTP_HOST'),
  SMTP_PORT: Number(process.env.SMTP_PORT ?? 587),
  SMTP_USER: required('SMTP_USER'),
  SMTP_PASS: required('SMTP_PASS'),

  SMTP_FROM: process.env.SMTP_FROM ?? 'Clinic API <no-reply@clinic.com>',
};
