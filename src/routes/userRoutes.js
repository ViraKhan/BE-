import { Router } from "express";
import {
  getCurrentUser,
  getPublicUserById,
  getUserTools,
  updateUserAvatar } from "../controllers/userController.js";
import { authenticate } from "../middleware/authenticate.js";
import { upload } from "../middleware/multer.js";

const router = Router();

/**
 * PRIVATE — get current user info
 * GET /users/me
 */
router.get("/users/me", authenticate, getCurrentUser);

/**
 * PUBLIC — get public profile by ID
 * GET /users/:userId
 */
router.get("/users/:userId", getPublicUserById);

/**
 * PUBLIC — get instruments published by user
 * GET /users/:userId/instruments
 */
router.get("/users/:userId/tools", getUserTools);


// PATCH /users/me/avatar
router.patch(
  "/users/me/avatar",
   authenticate,
   upload.single("avatar"),
   updateUserAvatar); // upload.single('avatar'), name in frontend form-data input


export default router;
