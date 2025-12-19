import Joi from 'joi';

export const createServiceSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required(),
});

export const searchServiceSchema = Joi.object({
  search: Joi.string()
    .trim()
    .min(2)
    .optional(),
  sortBy: Joi.string()
    .valid('name')
    .optional(),
  order: Joi.string()
    .valid('asc', 'desc')
    .optional(),
});
