
import { Router } from 'express';
import protect from '../middleware/protect.js';
import {
  getWorkspace,
  getWorkspaceMembers,
} from '../controllers/workspaceController.js';

const router = Router();

router.use(protect);

router.get('/', getWorkspace);
router.get('/members', getWorkspaceMembers);

export default router;
