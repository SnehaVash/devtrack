
import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import protect from '../middleware/protect.js';
import {
  register,
  login,
  getMe,
  forgotPassword,
  resetPassword,
} from '../controllers/authController.js';

const router = Router();

const registerRules = [
  body('name')
    .isString().withMessage('Name is required')
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2 to 50 characters'),
  body('email')
    .isString().withMessage('Email is required')
    .trim()
    .toLowerCase()
    .isEmail().withMessage('Enter a valid email'),
  body('password')
    .isString().withMessage('Password is required')
    .isLength({ min: 8, max: 72 }).withMessage('Password must be 8 to 72 characters'),
];

const loginRules = [
  body('email')
    .isString().withMessage('Email is required')
    .trim()
    .toLowerCase()
    .notEmpty().withMessage('Email is required'),
  body('password')
    .isString().withMessage('Password is required')
    .notEmpty().withMessage('Password is required'),
];

const forgotPasswordRules = [
  body('email')
    .isString().withMessage('Email is required')
    .trim()
    .toLowerCase()
    .isEmail().withMessage('Enter a valid email'),
];

const resetPasswordRules = [
  body('password')
    .isString().withMessage('Password is required')
    .isLength({ min: 8, max: 72 })
    .withMessage('Password must be 8 to 72 characters'),
];

router.post('/register', validate(registerRules), register);
router.post('/login', validate(loginRules), login);
router.post('/forgot-password', validate(forgotPasswordRules), forgotPassword);
router.post('/reset-password/:token', validate(resetPasswordRules), resetPassword);
router.get('/me', protect, getMe);

export default router;
