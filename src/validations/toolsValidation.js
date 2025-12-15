import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';
import { CATEGORY_IDS } from '../constants/categories.js';


// Кастомний валідатор для перевірки MongoDB ObjectId
const objectIdValidator = (value, helpers) => {
  if (!isValidObjectId(value)) {
    return helpers.message('Invalid ObjectId');
  }
  return value;
 };

// Схема для // GET /tools?query (валідація query-параметрів)
 export const getAllToolsSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(50).default(10),
    category: Joi.string().pattern(/^[a-z0-9-_,]+$/i)
      .optional(),
    search: Joi.string().allow('').optional(), // Дозволяємо порожній рядок
  }),
};

// Схема для GET /tools/:toolId, DELETE /tools/:toolId
export const toolIdSchema = {
  [Segments.PARAMS]: Joi.object({
    toolId: Joi.string().required().custom(objectIdValidator),
  }),
};
// POST /tools
export const createToolSchema = {
  [Segments.BODY]: Joi.object({
  title: Joi.string().min(1).required(),
  description: Joi.string().allow("").optional(),
  category: Joi.string().valid(...CATEGORY_IDS).optional(),
  price: Joi.number().optional(),
}),
};

// PATCH /tools/:toolId
export const updateToolSchema = {
  [Segments.PARAMS]: Joi.object({
    toolId: Joi.string().custom(objectIdValidator).required(),
  }),
  [Segments.BODY]: Joi.object({
    title: Joi.string().min(1).required(),
    description: Joi.string().allow("").optional(),
    category: Joi.string().valid(...CATEGORY_IDS).optional(),
    price: Joi.number().optional(),
  }).or("title", "description", "category", "price"), // Принаймні одне поле повинно бути присутнє
};
