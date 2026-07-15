import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LNavbar = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="flex justify-between h-16 items-center">
            {/* Logo / Brand */}
            <div className="flex-shrink-0 flex items-center">
                <Link to="/home" className="text-2xl font-extrabold text-emerald-600 tracking-tight hover:text-emerald-500 transition-colors">
                    NutriAssist
                </Link>
            </div>

            {/* Logged In Nav Links */}
            <div className="hidden md:flex space-x-6 items-center">
                <Link to="/home" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
                    Home
                </Link>
                <Link to="/dashboard" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
                    Macros
                </Link>
                <Link to="/plans/new" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
                    New Plan
                </Link>
                <Link to="/suggestions/new" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
                    Recalculate
                </Link>
                <Link to="/profile" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors border-l pl-4 border-gray-200">
                    Profile ({user?.name || 'User'})
                </Link>
                <button
                    onClick={handleLogout}
                    className="text-gray-500 hover:text-red-600 font-medium cursor-pointer transition-colors"
                >
                    Log out
                </button>
            </div>

            {/* Mobile layout helper toggler can be omitted for simplicity or structured cleanly */}
        </div>
    );
};

export default LNavbar;
