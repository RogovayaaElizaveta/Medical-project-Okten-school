import { Router } from 'express';
import { MedicalServiceController } from '../controllers/service.controller';
import { validate } from '../middlewares/validate.middleware';
import {
  createServiceSchema,
  searchServiceSchema,
} from '../validators/service.validator';
import { authMiddleware } from '../middlewares/auth.middleware';
import { roleMiddleware } from '../middlewares/role.middleware';
import { Role } from '../enum/role.enum';

const router = Router();
const ctrl = new MedicalServiceController();

/**
 * Create medical service (ADMIN only)
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware(Role.ADMIN),
  validate(createServiceSchema),
  ctrl.create
);

/**
 * Search services (public)
 */
router.get(
  '/',
  validate(searchServiceSchema, 'query'),
  ctrl.getAll
);

export default router;

