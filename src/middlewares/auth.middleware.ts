import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { ApiError } from '../utils/api-error';
import { TokenType } from '../enum/token-type.enum';
import { AuthRequest } from '../types/auth-request';

export function authMiddleware(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(ApiError.unauthorized());
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyToken(token);

    if (payload.type !== TokenType.ACCESS) {
      return next(ApiError.unauthorized('Invalid token type'));
    }

    // 🔥 КЛЮЧОВЕ — гарантуємо повноту payload
    if (!payload.userId || !payload.email || !payload.role) {
      return next(ApiError.unauthorized('Invalid access token'));
    }

    req.user = {
      id: payload.userId,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch {
    next(ApiError.unauthorized());
  }
}

