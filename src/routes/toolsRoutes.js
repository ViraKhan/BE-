import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import {
  createTool,
  getAllTools,
  getToolById,
  updateTool,
  deleteTool
} from '../controllers/toolsController.js';
import {
  createToolSchema,
  getAllToolsSchema,
  toolIdSchema,
  updateToolSchema
} from "../validations/toolsValidation.js";

const router = Router();

// PUBLIC
router.get("/", celebrate(getAllToolsSchema), getAllTools);
router.get("/:toolId", celebrate(toolIdSchema), getToolById);

// PRIVATE — всі приватні маршрути повинні бути після middleware
router.post("/", authenticate, celebrate(createToolSchema), createTool);
router.patch("/:toolId", authenticate, celebrate(updateToolSchema), updateTool);
router.delete("/:toolId", authenticate, celebrate(toolIdSchema), deleteTool);

export default router;
