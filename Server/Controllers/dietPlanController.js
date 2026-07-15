import DietPlan from '../models/DietPlan.js';

// @desc    Create a new diet plan
// @route   POST /api/plans
// @access  Private
export const createDietPlan = async (req, res) => {
    try {
        const { startDate, endDate, goal } = req.body;

        if (!startDate || !endDate || !goal) {
            return res.status(400).json({ message: 'Please provide start date, end date, and goal.' });
        }

        const plan = await DietPlan.create({
            userId: req.user.id,
            startDate,
            endDate,
            goal
        });

        res.status(201).json(plan);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get all diet plans for logged-in user
// @route   GET /api/plans
// @access  Private
export const getDietPlans = async (req, res) => {
    try {
        const plans = await DietPlan.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
