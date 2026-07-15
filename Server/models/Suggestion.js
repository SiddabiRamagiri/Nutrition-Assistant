import mongoose from 'mongoose';

const suggestionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    suggestedCalories: {
        type: Number,
        required: true
    },
    macros: {
        protein: { type: Number, required: true },
        carbs: { type: Number, required: true },
        fats: { type: Number, required: true }
    },
    dateGenerated: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

export default mongoose.model('Suggestion', suggestionSchema);