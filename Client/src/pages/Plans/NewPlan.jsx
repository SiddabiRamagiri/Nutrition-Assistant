import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const NewPlan = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [planData, setPlanData] = useState({
        startDate: '',
        endDate: '',
        goal: 'Weight Loss'
    });

    const handleChange = (e) => {
        setPlanData({ ...planData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post('/api/plans', planData);
            console.log('New Plan Created:', response.data);
            navigate('/home'); // Redirect back to Home dashboard
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save diet plan. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-900">Create a New Diet Plan</h2>
                    <p className="text-gray-500 mt-2">Set your timeline and fitness goal to stay on track.</p>
                </div>

                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                            <input
                                type="date"
                                name="startDate"
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                                value={planData.startDate}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                            <input
                                type="date"
                                name="endDate"
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                                value={planData.endDate}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Primary Goal</label>
                        <select
                            name="goal"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                            value={planData.goal}
                            onChange={handleChange}
                        >
                            <option value="Weight Loss">Weight Loss (Caloric Deficit)</option>
                            <option value="Maintenance">Maintenance</option>
                            <option value="Muscle Gain">Muscle Gain (Caloric Surplus)</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-700 transition-colors shadow-md mt-4 disabled:bg-emerald-400 cursor-pointer"
                    >
                        {loading ? 'Saving Plan...' : 'Save Diet Plan'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default NewPlan;