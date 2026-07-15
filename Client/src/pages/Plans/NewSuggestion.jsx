import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const NewSuggestion = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGenerate = async () => {
        setLoading(true);
        setError(null);

        try {
            // Trigger calculation on the backend
            const response = await axios.post('/api/suggestions', {});
            console.log('Macros generated successfully:', response.data);

            // Redirect back to dashboard to view the target
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to generate new targets. Make sure your profile has weight and height set.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto py-16 px-4 text-center">
            <div className="bg-emerald-50 rounded-3xl p-10 border border-emerald-100 shadow-sm">
                <svg className="w-16 h-16 text-emerald-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Recalculate Macros</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    Has your weight, height, or activity level changed recently? Generate a brand new nutrition suggestion to ensure your daily targets are perfectly aligned with your current body.
                </p>

                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="bg-emerald-600 text-white font-bold py-3 px-8 rounded-full hover:bg-emerald-700 transition-all transform hover:-translate-y-1 shadow-lg text-lg disabled:bg-emerald-400 cursor-pointer"
                >
                    {loading ? 'Generating Targets...' : 'Generate New Targets'}
                </button>
            </div>
        </div>
    );
};

export default NewSuggestion;