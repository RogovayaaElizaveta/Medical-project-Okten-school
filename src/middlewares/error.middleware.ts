import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/api-error';
import { env } from '../config/env';
import { Prisma } from '@prisma/client';

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // Custom API errors
  if (err instanceof ApiError) {
    return res.status(err.status).json({
      message: err.message,
      errors: err.errors ?? null,
    });
  }

  // Prisma known errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    return res.status(400).json({
      message: 'Database error',
      errors: err.meta ?? null,
    });
  }

  // Unexpected errors
  if (env.NODE_ENV !== 'production') {
    console.error('🔥 Unexpected error:', err);
  }

  return res.status(500).json({
    message: 'Internal server error',
  });
}

