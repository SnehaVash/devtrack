import { Router } from 'express';
import { body, query } from 'express-validator';
import validate from '../middleware/validate.js';
import protect from '../middleware/protect.js';
import { PROJECT_STATUSES, PRIORITIES } from '../utils/constants.js';
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';

const router = Router();

// Every route in this file needs a logged-in user
router.use(protect);

// A cleared date field sends '' (an empty string). 'falsy' treats that as "no date"
// and skips the date check, and Mongoose then stores it as null.
const createRules = [
  body('name')
    .isString().withMessage('Project name is required')
    .trim()
    .notEmpty().withMessage('Project name is required')
    .isLength({ max: 100 }).withMessage('Project name must be at most 100 characters'),
  body('description')
    .optional()
    .isString().withMessage('Description must be text')
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must be at most 1000 characters'),
  body('startDate')
    .optional({ values: 'falsy' })
    .isISO8601({ strict: true }).withMessage('Enter a valid start date'),
  body('dueDate')
    .optional({ values: 'falsy' })
    .isISO8601({ strict: true }).withMessage('Enter a valid due date'),
  body('status')
    .optional()
    .isIn(PROJECT_STATUSES).withMessage('Invalid status'),
  body('priority')
    .optional()
    .isIn(PRIORITIES).withMessage('Invalid priority'),
];



const updateRules = [
  body('name')
    .optional()
    .isString().withMessage('Project name must be text')
    .trim()
    .notEmpty().withMessage('Project name cannot be empty')
    .isLength({ max: 100 }).withMessage('Project name must be at most 100 characters'),

  body('description')
    .optional()
    .isString().withMessage('Description must be text')
    .trim()
    .isLength({ max: 1000 }).withMessage('Description must be at most 1000 characters'),

  body('startDate')
    .optional({ values: 'falsy' })
    .isISO8601({ strict: true }).withMessage('Enter a valid start date'),

  body('dueDate')
    .optional({ values: 'falsy' })
    .isISO8601({ strict: true }).withMessage('Enter a valid due date'),

  body('status')
    .optional()
    .isString().withMessage('Invalid status')
    .isIn(PROJECT_STATUSES).withMessage('Invalid status'),

  body('priority')
    .optional()
    .isString().withMessage('Invalid priority')
    .isIn(PRIORITIES).withMessage('Invalid priority'),
];




// isString() is what stops a request like ?status[$ne]=x or ?status=a&status=b from
// reaching the database filter. These rules only check; they never change req.query.
const listRules = [
  query('status')
    .optional({ values: 'falsy' })
    .isString().withMessage('Invalid status')
    .isIn(PROJECT_STATUSES).withMessage('Invalid status'),
  query('priority')
    .optional({ values: 'falsy' })
    .isString().withMessage('Invalid priority')
    .isIn(PRIORITIES).withMessage('Invalid priority'),
  query('search')
    .optional()
    .isString().withMessage('Invalid search')
    .isLength({ max: 100 }).withMessage('Search must be at most 100 characters'),
];

router.post('/', validate(createRules), createProject);
router.get('/', validate(listRules), getProjects);
router.get('/:id', getProject);
router.put('/:id', validate(updateRules), updateProject);
router.delete('/:id', deleteProject);

export default router;
