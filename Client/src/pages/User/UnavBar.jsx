import { Link } from 'react-router-dom';

const UnavBar = () => {
    return (
        <div className="flex justify-between h-16 items-center">
            {/* Logo / Brand */}
            <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-2xl font-extrabold text-emerald-600 tracking-tight hover:text-emerald-500 transition-colors">
                    NutriAssist
                </Link>
            </div>

            {/* Public Links */}
            <div className="flex space-x-6 items-center">
                <Link to="/login" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
                    Log in
                </Link>
                <Link to="/register" className="bg-emerald-600 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-700 shadow-sm transition-all transform hover:-translate-y-0.5">
                    Get Started
                </Link>
            </div>
        </div>
    );
};

export default UnavBar;
