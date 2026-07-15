import express from 'express';
import { createDietPlan, getDietPlans } from '../Controllers/dietPlanController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Both routes are protected - user must be logged in
router.post('/', protect, createDietPlan);
router.get('/', protect, getDietPlans);

export default router;
