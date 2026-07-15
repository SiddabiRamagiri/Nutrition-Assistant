import express from 'express';
import { generateSuggestion, getSuggestions } from '../Controllers/SuggestedController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Both routes are protected - user must be logged in
router.post('/', protect, generateSuggestion);
router.get('/', protect, getSuggestions);

export default router;