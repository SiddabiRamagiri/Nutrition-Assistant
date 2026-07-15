import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
    const { token } = useAuth();

    // If already logged in, go straight to home/dashboard
    if (token) {
        return <Navigate to="/home" replace />;
    }

    return (
        <div className="relative overflow-hidden bg-gray-50 min-h-[85vh] flex flex-col justify-center">
            {/* Background elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
                <div className="absolute top-12 left-10 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob"></div>
                <div className="absolute top-40 right-10 w-80 h-80 bg-teal-100 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 leading-tight">
                    Master Your Macros, <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                        Fuel Your Potential.
                    </span>
                </h1>
                <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 mb-12 font-light leading-relaxed">
                    Track your daily nutrition, calculate custom targets based on your unique profile, and manage structured diet plans effortlessly.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
                    <Link to="/register" className="bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-emerald-700 shadow-xl transition-all transform hover:-translate-y-1 hover:shadow-emerald-200">
                        Start Tracking Free
                    </Link>
                    <Link to="/login" className="bg-white text-emerald-600 border border-emerald-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-emerald-50 shadow-md transition-all">
                        Sign In
                    </Link>
                </div>

                {/* Features Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Macro Recommendations</h3>
                        <p className="text-gray-500 leading-relaxed">Get calculated daily calories, protein, fats, and carbs tailored to your weight, height, and activity level.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Structured Diet Plans</h3>
                        <p className="text-gray-500 leading-relaxed">Establish plans with targets, timeframes, and weight goals, allowing you to track progress directly on your timeline.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Private & Secure</h3>
                        <p className="text-gray-500 leading-relaxed">Your profiles, daily diet plans, and calculations are kept secure and separate for your account only.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
