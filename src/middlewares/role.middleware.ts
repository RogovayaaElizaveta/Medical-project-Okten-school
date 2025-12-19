import { Response, NextFunction } from 'express';
import { Role } from '../enum/role.enum';
import { ApiError } from '../utils/api-error';
import { AuthRequest } from '../types/auth-request';

/**
 * Require specific user role
 * Example: roleMiddleware(Role.ADMIN)
 */
export function roleMiddleware(requiredRole: Role) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }

    if (req.user.role !== requiredRole) {
      return next(ApiError.forbidden('Access denied'));
    }

    next();
  };
}
