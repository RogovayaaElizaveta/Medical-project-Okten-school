import { Router } from 'express';
import { ClinicController } from '../controllers/clinic.controller';
import { validate } from '../middlewares/validate.middleware';
import {
  createClinicSchema,
  searchClinicSchema,
} from '../validators/clinic.validator';
import { authMiddleware } from '../middlewares/auth.middleware';
import { roleMiddleware } from '../middlewares/role.middleware';
import { Role } from '../enum/role.enum';

const router = Router();
const ctrl = new ClinicController();

/**
 * Create clinic (ADMIN only)
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware(Role.ADMIN),
  validate(createClinicSchema),
  ctrl.create
);

/**
 * Search clinics (public)
 */
router.get(
  '/',
  validate(searchClinicSchema, 'query'),
  ctrl.getAll
);

export default router;


