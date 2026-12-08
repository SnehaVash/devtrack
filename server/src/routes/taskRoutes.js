
import { Router } from 'express';
import { body, param } from 'express-validator';
import validate from '../middleware/validate.js';
import protect from '../middleware/protect.js';
import { TASK_STATUSES, PRIORITIES } from '../utils/constants.js';
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';

const router = Router();

// All task routes require authentication
router.use(protect);

const createRules = [
  body('title')
    .isString().withMessage('Task title is required')
    .trim()
    .notEmpty().withMessage('Task title is required')
    .isLength({ max: 200 }).withMessage('Task title must be at most 200 characters'),

  body('description')
    .optional()
    .isString().withMessage('Description must be text')
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must be at most 1000 characters'),

  body('status')
    .optional()
    .isString().withMessage('Invalid status')
    .isIn(TASK_STATUSES).withMessage('Invalid status'),

  body('priority')
    .optional()
    .isString().withMessage('Invalid priority')
    .isIn(PRIORITIES).withMessage('Invalid priority'),

  body('dueDate')
    .optional({ values: 'falsy' })
    .isISO8601({ strict: true }).withMessage('Enter a valid due date'),
];

const updateRules = [
  body('title')
    .optional()
    .isString().withMessage('Task title must be text')
    .trim()
    .notEmpty().withMessage('Task title cannot be empty')
    .isLength({ max: 200 }).withMessage('Task title must be at most 200 characters'),

  body('description')
    .optional()
    .isString().withMessage('Description must be text')
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must be at most 1000 characters'),

  body('status')
    .optional()
    .isString().withMessage('Invalid status')
    .isIn(TASK_STATUSES).withMessage('Invalid status'),

  body('priority')
    .optional()
    .isString().withMessage('Invalid priority')
    .isIn(PRIORITIES).withMessage('Invalid priority'),

  body('dueDate')
    .optional({ values: 'falsy' })
    .isISO8601({ strict: true }).withMessage('Enter a valid due date'),
];

const projectIdRules = [
  param('projectId')
    .isMongoId().withMessage('Invalid project id'),
];

const taskIdRules = [
  param('id')
    .isMongoId().withMessage('Invalid task id'),
];

// Routes for tasks inside a project
router.post(
  '/projects/:projectId/tasks',
  projectIdRules,
  validate(createRules),
  createTask
);

router.get(
  '/projects/:projectId/tasks',
  projectIdRules,
  validate([]),
  getTasks
);

// Routes for individual tasks
router.get(
  '/tasks/:id',
  taskIdRules,
  validate([]),
  getTask
);

router.put(
  '/tasks/:id',
  taskIdRules,
  validate(updateRules),
  updateTask
);

router.delete(
  '/tasks/:id',
  taskIdRules,
  validate([]),
  deleteTask
);

export default router;
