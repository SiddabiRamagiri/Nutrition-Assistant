import mongoose from 'mongoose';

const nutritionFactSchema = new mongoose.Schema({
    mealId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Meal',
        required: false
    },
    dietPlanId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'DietPlan',
        required: false
    },
    foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Food',
        required: true
    },
    quantity: {
        type: Number,
        default: 1,
        required: true
    },
    // Captured/calculated values for reporting & performance
    calories: {
        type: Number,
        required: true
    },
    carbohydrates: {
        type: Number,
        required: true
    },
    proteins: {
        type: Number,
        required: true
    },
    fats: {
        type: Number,
        required: true
    }
}, { timestamps: true });

export default mongoose.model('NutritionFact', nutritionFactSchema);
