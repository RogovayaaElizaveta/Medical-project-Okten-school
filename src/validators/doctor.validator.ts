import Joi from 'joi';

export const createDoctorSchema = Joi.object({
  firstName: Joi.string().trim().min(2).required(),
  lastName: Joi.string().trim().min(2).required(),
  phone: Joi.string().trim().min(5).required(),
  email: Joi.string().email().required(),
  clinicIds: Joi.array().items(Joi.string().uuid()).min(1).required(),
  serviceIds: Joi.array().items(Joi.string().uuid()).min(1).required(),
});

export const searchDoctorSchema = Joi.object({
  search: Joi.string().trim().min(2).optional(),
  clinicId: Joi.string().uuid().optional(),
  serviceId: Joi.string().uuid().optional(),
  sortBy: Joi.string().valid('firstName', 'lastName').optional(),
  order: Joi.string().valid('asc', 'desc').optional(),
});
