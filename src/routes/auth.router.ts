import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import {
  registerSchema,
  loginSchema,
  refreshSchema,
  logoutSchema,
  resetPasswordRequestSchema,
  resetPasswordSchema,
} from '../validators/auth.validator';

const router = Router();
const ctrl = new AuthController();

/**
 * Auth
 */
router.post('/register', validate(registerSchema), ctrl.register);
router.post('/login', validate(loginSchema), ctrl.login);

/**
 * Tokens
 */
router.post('/refresh', validate(refreshSchema), ctrl.refresh);
router.post('/logout', validate(logoutSchema), ctrl.logout);

/**
 * Password reset
 */
router.post(
  '/reset-password',
  validate(resetPasswordRequestSchema),
  ctrl.requestReset
);

router.post(
  '/reset-password/confirm',
  validate(resetPasswordSchema),
  ctrl.resetPassword
);

export default router;

