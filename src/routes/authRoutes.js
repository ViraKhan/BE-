import { Router } from 'express';
import { celebrate } from 'celebrate';
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshUserSession,
  requestResetEmail,
  resetPassword } from '../controllers/authController.js';
import {
  registerUserSchema,
  loginUserSchema,
  requestResetEmailSchema,
  resetPasswordSchema
 } from '../validations/authValidation.js';

 import { authenticate } from '../middleware/authenticate.js';


const router = Router();

// Public
// Registration and Login
router.post("/auth/register", celebrate(registerUserSchema), registerUser);
// Login
router.post("/auth/login", celebrate(loginUserSchema), loginUser);
// Password Reset
router.post("/auth/request-reset-email", celebrate(requestResetEmailSchema), requestResetEmail);
// Reset Password
router.post("/auth/reset-password", celebrate(resetPasswordSchema), resetPassword);

// Private
// Logout
router.post("/auth/logout", authenticate, logoutUser);
// Refresh Session
router.post("/auth/refresh", refreshUserSession);

export default router;
