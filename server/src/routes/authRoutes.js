import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import protect from '../middleware/protect.js';
import { register, login, getMe } from '../controllers/authController.js';

const router = Router();

// isString() rejects objects and arrays, so a request like {"email": {"$ne": null}}
// can never reach the database query in the login controller.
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

router.post('/register', validate(registerRules), register);
router.post('/login', validate(loginRules), login);
router.get('/me', protect, getMe);

export default router;
