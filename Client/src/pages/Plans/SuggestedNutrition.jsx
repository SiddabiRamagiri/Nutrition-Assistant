import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const SuggestedNutrition = () => {
    const [suggestion, setSuggestion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSuggestions = async () => {
            try {
                const response = await axios.get('/api/suggestions');
                if (response.data && response.data.length > 0) {
                    setSuggestion(response.data[0]); // latest suggestion
                }
            } catch (err) {
                console.error('Error fetching suggestions:', err);
                setError('Could not load suggestions.');
            } finally {
                setLoading(false);
            }
        };

        fetchSuggestions();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    if (!suggestion) {
        return (
            <div className="max-w-xl mx-auto py-16 px-4 text-center">
                <div className="bg-white rounded-3xl p-10 shadow-lg border border-gray-100">
                    <div className="bg-emerald-50 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-2">No Macro Targets Found</h2>
                    <p className="text-gray-500 mb-8">
                        You have not generated any daily macronutrient targets yet. Let's calculate your optimal caloric intake based on your weight, height, and activity level.
                    </p>
                    <Link to="/suggestions/new" className="bg-emerald-600 text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-700 transition-all shadow-md inline-block">
                        Calculate My Macros
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Your Daily Macro Target</h2>
                <p className="mt-4 text-lg text-gray-500">Based on your current profile metrics and activity levels.</p>
            </div>

            {/* Main Calorie Card */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8 border border-gray-100 transform transition hover:-translate-y-1 duration-300">
                <div className="px-6 py-10 sm:px-12 sm:py-14 text-center">
                    <p className="text-xl font-medium text-gray-500 mb-2">Daily Calorie Goal</p>
                    <div className="flex items-center justify-center">
                        <span className="text-7xl font-extrabold text-emerald-600">{suggestion.suggestedCalories}</span>
                        <span className="text-2xl font-medium text-gray-400 ml-3 mt-8">kcal</span>
                    </div>
                    <p className="text-sm text-gray-400 mt-4">Calculated on {new Date(suggestion.dateGenerated).toLocaleDateString()}</p>
                </div>
            </div>

            {/* Macro Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {/* Protein */}
                <div className="bg-rose-50 rounded-2xl p-8 border border-rose-100 flex flex-col items-center text-center">
                    <div className="bg-rose-100 p-3 rounded-full mb-4">
                        <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                        </svg>
                    </div>
                    <p className="text-gray-500 font-medium mb-1">Protein (30%)</p>
                    <p className="text-3xl font-bold text-gray-900">{suggestion.macros.protein}g</p>
                </div>

                {/* Carbs */}
                <div className="bg-sky-50 rounded-2xl p-8 border border-sky-100 flex flex-col items-center text-center">
                    <div className="bg-sky-100 p-3 rounded-full mb-4">
                        <svg className="w-8 h-8 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                        </svg>
                    </div>
                    <p className="text-gray-500 font-medium mb-1">Carbohydrates (40%)</p>
                    <p className="text-3xl font-bold text-gray-900">{suggestion.macros.carbs}g</p>
                </div>

                {/* Fats */}
                <div className="bg-amber-50 rounded-2xl p-8 border border-amber-100 flex flex-col items-center text-center">
                    <div className="bg-amber-100 p-3 rounded-full mb-4">
                        <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                    </div>
                    <p className="text-gray-500 font-medium mb-1">Fats (30%)</p>
                    <p className="text-3xl font-bold text-gray-900">{suggestion.macros.fats}g</p>
                </div>
            </div>

            <div className="text-center">
                <Link to="/suggestions/new" className="text-emerald-600 hover:text-emerald-700 font-bold transition-all underline">
                    Recalculate Macros
                </Link>
            </div>
        </div>
    );
};

export default SuggestedNutrition;