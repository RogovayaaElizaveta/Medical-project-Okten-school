import { Router } from 'express';
import { DoctorController } from '../controllers/doctor.controller';
import { validate } from '../middlewares/validate.middleware';
import {
  createDoctorSchema,
  searchDoctorSchema,
} from '../validators/doctor.validator';
import { authMiddleware } from '../middlewares/auth.middleware';
import { roleMiddleware } from '../middlewares/role.middleware';
import { Role } from '../enum/role.enum';

const router = Router();
const ctrl = new DoctorController();

/**
 * Create doctor (ADMIN only)
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware(Role.ADMIN),
  validate(createDoctorSchema),
  ctrl.create
);

/**
 * Search doctors (public)
 */
router.get(
  '/',
  validate(searchDoctorSchema, 'query'),
  ctrl.getAll
);

export default router;

