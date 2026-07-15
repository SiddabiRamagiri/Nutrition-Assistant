import Suggestion from '../models/Suggestion.js';
import User from '../models/User.js';
import { calculateMacros } from '../utils/suggestNutrition.js';

// @desc    Generate new nutrition suggestion for logged-in user
// @route   POST /api/suggestions
export const generateSuggestion = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user || !user.weight || !user.height) {
            return res.status(400).json({ message: 'User profile is incomplete. Please update weight and height.' });
        }

        const { suggestedCalories, macros } = calculateMacros(user);

        const suggestion = await Suggestion.create({
            userId: user._id,
            suggestedCalories,
            macros
        });

        res.status(201).json(suggestion);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get all suggestions for logged-in user
// @route   GET /api/suggestions
export const getSuggestions = async (req, res) => {
    try {
        const suggestions = await Suggestion.find({ userId: req.user.id }).sort({ dateGenerated: -1 });
        res.json(suggestions);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};