import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const UserData = () => {
    const { user, updateProfile } = useAuth();
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        weight: '',
        height: '',
        gender: 'Male',
        activityLevel: 'Sedentary'
    });

    // Populate form data once user info is loaded
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                weight: user.weight || '',
                height: user.height || '',
                gender: user.gender || 'Male',
                activityLevel: user.activityLevel || 'Sedentary'
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMessage('');
        setErrorMessage('');

        const submissionData = {
            ...formData,
            weight: Number(formData.weight),
            height: Number(formData.height)
        };

        try {
            const response = await axios.put('/api/users/profile', submissionData);
            updateProfile(response.data);
            setSuccessMessage('Profile updated successfully!');
            setTimeout(() => setSuccessMessage(''), 4000);
        } catch (err) {
            setErrorMessage(err.response?.data?.message || 'Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-100">
                <div className="bg-emerald-600 px-6 py-8 sm:p-10">
                    <h3 className="text-3xl font-extrabold text-white">Your Profile</h3>
                    <p className="mt-2 text-emerald-100 font-light">Update your physical metrics to keep your macros and daily calorie calculations accurate.</p>
                </div>

                <div className="px-6 py-8 sm:p-10">
                    {/* Status Alerts */}
                    {successMessage && (
                        <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg text-sm text-center">
                            {successMessage}
                        </div>
                    )}
                    {errorMessage && (
                        <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm text-center">
                            {errorMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                <select
                                    name="gender"
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    value={formData.gender}
                                    onChange={handleChange}
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                                <input
                                    name="weight"
                                    type="number"
                                    required
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    value={formData.weight}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                                <input
                                    name="height"
                                    type="number"
                                    required
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    value={formData.height}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Activity Level</label>
                                <select
                                    name="activityLevel"
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    value={formData.activityLevel}
                                    onChange={handleChange}
                                >
                                    <option value="Sedentary">Sedentary (Little to no exercise)</option>
                                    <option value="Lightly Active">Lightly Active (1-3 days/week)</option>
                                    <option value="Moderately Active">Moderately Active (3-5 days/week)</option>
                                    <option value="Very Active">Very Active (6-7 days/week)</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-700 transition-colors shadow-md disabled:bg-emerald-400 cursor-pointer"
                        >
                            {loading ? 'Saving Changes...' : 'Save Profile Changes'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UserData;