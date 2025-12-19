import Joi from 'joi';

export const createClinicSchema = Joi.object({
  name: Joi.string().min(2).required(),
});

export const searchClinicSchema = Joi.object({
  search: Joi.string().optional(), // назва клініки
  doctorId: Joi.string().uuid().optional(), // фільтр по лікарю
  serviceId: Joi.string().uuid().optional(), // фільтр по послузі
  sortBy: Joi.string().valid('name').optional(),
  order: Joi.string().valid('asc', 'desc').optional(),
});

