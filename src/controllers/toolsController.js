import createHttpError from 'http-errors';
import { Tool } from '../models/tool.js';


export const getAllTools = async (req, res) => {
const { page = 1, limit = 10, category, search } = req.query;

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);

  const skip = (pageNum - 1) * limitNum;
  const filter = {};

    // Фільтр за категоріями
   if (category) {
    filter.category = { $in: category.split(',').map(c => c.trim()) };
  }

   // Пошук за назвою (?search=дриль)
  if (search) {
    filter.$text = { $search: search };
  }


  const [tools, totalItems] = await Promise.all([
    Tool.find(filter).skip(skip).limit(limitNum),
    Tool.countDocuments(filter)
  ]);

 const totalPages = Math.ceil(totalItems / limitNum);

  res.status(200).json({
    page: pageNum,
    limit: limitNum,
    totalItems,
    totalPages,
    tools,
  });
};

export const getToolById = async (req, res) => {
  const { toolId } = req.params;

  const tool = await Tool.findById(toolId);
  if (!tool) {
     throw createHttpError(404, 'Tool not found');
  }
  res.status(200).json(tool);
  };

// POST створення нового інструменту "/tools"
 export const createTool = async (req, res) => {
  const tool = await Tool.create({
    ...req.body,
    owner: req.user._id,
 });
  res.status(201).json(tool);
};


// PATCH-запит (update) до маршруту "/tools/:toolId"
 export const updateTool = async (req, res) => {
  const { toolId} = req.params;
  const tool = await Tool.findOneAndUpdate(
    { _id: toolId, owner: req.user._id },
    req.body,
    { new: true });
  if (!tool) {
    throw createHttpError(404, 'Tool not found');
  }
  res.status(200).json(tool);
};

// DELETE-запит до маршруту "/tools/:toolId"
 export const deleteTool = async (req, res) => {
   const { toolId } = req.params;
   const tool = await Tool.findOneAndDelete({
     _id: toolId,
    owner: req.user._id, // Переконуємося, що instrument належить автентифікованому користувачу
  });

  if (!tool) {
    throw createHttpError(404, 'Tool not found');
  }
  res.status(200).json(tool);
};
