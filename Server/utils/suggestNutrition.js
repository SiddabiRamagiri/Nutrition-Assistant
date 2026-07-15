export const calculateMacros = (user) => {
    const { weight, height, gender, activityLevel } = user;

    // 1. Calculate Basal Metabolic Rate (BMR)
    // Note: Since age isn't in our schema, we use a standard baseline multiplier
    let bmr;
    if (gender === 'Male') {
        bmr = 10 * weight + 6.25 * height + 5;
    } else if (gender === 'Female') {
        bmr = 10 * weight + 6.25 * height - 161;
    } else {
        bmr = 10 * weight + 6.25 * height - 78; // Average for 'Other'
    }

    // 2. Apply Activity Multiplier
    let activityMultiplier = 1.2; // Sedentary default
    switch (activityLevel) {
        case 'Lightly Active': activityMultiplier = 1.375; break;
        case 'Moderately Active': activityMultiplier = 1.55; break;
        case 'Very Active': activityMultiplier = 1.725; break;
    }

    const dailyCalories = Math.round(bmr * activityMultiplier);

    // 3. Calculate Macros (Standard balanced diet: 30% Protein, 40% Carbs, 30% Fat)
    // Protein: 4 calories per gram
    // Carbs: 4 calories per gram
    // Fats: 9 calories per gram
    const protein = Math.round((dailyCalories * 0.30) / 4);
    const carbs = Math.round((dailyCalories * 0.40) / 4);
    const fats = Math.round((dailyCalories * 0.30) / 9);

    return {
        suggestedCalories: dailyCalories,
        macros: { protein, carbs, fats }
    };
};