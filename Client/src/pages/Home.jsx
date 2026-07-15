import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();
    const [latestPlan, setLatestPlan] = useState(null);
    const [latestSuggestion, setLatestSuggestion] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch diet plans
                const plansResponse = await axios.get('/api/plans');
                if (plansResponse.data && plansResponse.data.length > 0) {
                    setLatestPlan(plansResponse.data[0]); // sorted by latest
                }

                // Fetch macro suggestion
                const suggestionsResponse = await axios.get('/api/suggestions');
                if (suggestionsResponse.data && suggestionsResponse.data.length > 0) {
                    setLatestSuggestion(suggestionsResponse.data[0]);
                }
            } catch (err) {
                console.error('Error loading dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {/* Header Greeting */}
            <div className="mb-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-3xl p-8 shadow-md relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-4xl font-extrabold mb-2">Welcome back, {user?.name || 'Friend'}!</h2>
                    <p className="text-emerald-50 text-lg font-light">Here is your daily nutrition summary and status.</p>
                </div>
                <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 hidden md:block">
                    <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 100 100"><path d="M50 15a35 35 0 1 0 35 35 35 35 0 0 0-35-35zm0 60a25 25 0 1 1 25-25 25 25 0 0 1-25 25z"></path></svg>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left/Middle Column: Diet Plan & Macros */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Active Diet Plan Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-900">Current Diet Plan</h3>
                            {latestPlan && (
                                <Link to="/plans/new" className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold transition-colors">
                                    New Plan
                                </Link>
                            )}
                        </div>

                        {latestPlan ? (
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/50">
                                    <div className="bg-emerald-100 text-emerald-600 p-3 rounded-lg">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Primary Goal</p>
                                        <p className="text-lg font-bold text-gray-950">{latestPlan.goal}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <p className="text-xs text-gray-400 font-medium">Start Date</p>
                                        <p className="text-sm font-semibold text-gray-800">{new Date(latestPlan.startDate).toLocaleDateString()}</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <p className="text-xs text-gray-400 font-medium">End Date</p>
                                        <p className="text-sm font-semibold text-gray-800">{new Date(latestPlan.endDate).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                <p className="text-gray-500 mb-4">You don't have an active diet plan.</p>
                                <Link to="/plans/new" className="bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-emerald-700 shadow-sm transition-colors text-sm">
                                    Create a Diet Plan
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Macro Target Quick View */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-900">Daily Macro Targets</h3>
                            {latestSuggestion && (
                                <Link to="/dashboard" className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold transition-colors">
                                    Full Details
                                </Link>
                            )}
                        </div>

                        {latestSuggestion ? (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="bg-gray-50 p-4 rounded-xl text-center border border-gray-100">
                                    <p className="text-xs text-gray-400 font-bold mb-1">CALORIES</p>
                                    <p className="text-xl font-extrabold text-emerald-600">{latestSuggestion.suggestedCalories} <span className="text-xs font-normal text-gray-400">kcal</span></p>
                                </div>
                                <div className="bg-rose-50/50 p-4 rounded-xl text-center border border-rose-100/50">
                                    <p className="text-xs text-rose-500 font-bold mb-1">PROTEIN</p>
                                    <p className="text-xl font-extrabold text-gray-850">{latestSuggestion.macros.protein}g</p>
                                </div>
                                <div className="bg-sky-50/50 p-4 rounded-xl text-center border border-sky-100/50">
                                    <p className="text-xs text-sky-500 font-bold mb-1">CARBS</p>
                                    <p className="text-xl font-extrabold text-gray-850">{latestSuggestion.macros.carbs}g</p>
                                </div>
                                <div className="bg-amber-50/50 p-4 rounded-xl text-center border border-amber-100/50">
                                    <p className="text-xs text-amber-500 font-bold mb-1">FATS</p>
                                    <p className="text-xl font-extrabold text-gray-850">{latestSuggestion.macros.fats}g</p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                <p className="text-gray-500 mb-4">No nutrition targets have been generated yet.</p>
                                <Link to="/suggestions/new" className="bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-emerald-700 shadow-sm transition-colors text-sm">
                                    Calculate My Macros
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Physical Metrics & Quick Links */}
                <div className="space-y-8">
                    {/* Metrics Summary */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900">Physical Metrics</h3>
                            <Link to="/profile" className="text-emerald-600 hover:text-emerald-700 text-sm font-semibold transition-colors">
                                Edit
                            </Link>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between py-2.5 border-b border-gray-55">
                                <span className="text-gray-500 font-medium">Weight</span>
                                <span className="font-semibold text-gray-850">{user?.weight || '--'} kg</span>
                            </div>
                            <div className="flex justify-between py-2.5 border-b border-gray-55">
                                <span className="text-gray-500 font-medium">Height</span>
                                <span className="font-semibold text-gray-850">{user?.height || '--'} cm</span>
                            </div>
                            <div className="flex justify-between py-2.5 border-b border-gray-55">
                                <span className="text-gray-500 font-medium">Gender</span>
                                <span className="font-semibold text-gray-850">{user?.gender || '--'}</span>
                            </div>
                            <div className="flex justify-between py-2.5">
                                <span className="text-gray-500 font-medium">Activity Level</span>
                                <span className="font-semibold text-gray-850">{user?.activityLevel || '--'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick navigation */}
                    <div className="bg-gray-900 text-white rounded-2xl p-6 shadow-md">
                        <h3 className="text-lg font-bold mb-4">Quick Shortcuts</h3>
                        <div className="flex flex-col gap-3">
                            <Link to="/dashboard" className="flex justify-between items-center bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                                <span className="text-sm">View Macro Dashboard</span>
                                <span>&rarr;</span>
                            </Link>
                            <Link to="/suggestions/new" className="flex justify-between items-center bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                                <span className="text-sm">Recalculate Daily Goal</span>
                                <span>&rarr;</span>
                            </Link>
                            <Link to="/plans/new" className="flex justify-between items-center bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition-colors">
                                <span className="text-sm">Set New Timeline Plan</span>
                                <span>&rarr;</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;