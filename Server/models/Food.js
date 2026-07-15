import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide food name'],
        unique: true,
        trim: true
    },
    calories: {
        type: Number,
        required: [true, 'Please provide calories (kcal)']
    },
    carbohydrates: {
        type: Number,
        required: [true, 'Please provide carbohydrates (g)']
    },
    proteins: {
        type: Number,
        required: [true, 'Please provide proteins (g)']
    },
    fats: {
        type: Number,
        required: [true, 'Please provide fats (g)']
    }
}, { timestamps: true });

export default mongoose.model('Food', foodSchema);
