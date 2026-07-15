import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: [true, 'Please specify meal name (e.g. Breakfast, Lunch, Dinner)'],
        trim: true
    },
    date: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

export default mongoose.model('Meal', mealSchema);
