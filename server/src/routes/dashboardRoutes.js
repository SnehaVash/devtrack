import { Router } from 'express';
import protect from '../middleware/protect.js';
import { getDashboardStats } from '../controllers/dashboardController.js';

const router = Router();

router.use(protect);

router.get('/stats', getDashboardStats);

export default router;
