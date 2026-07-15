import { useAuth } from '../context/AuthContext';
import LNavbar from './LNavbar';
import UnavBar from '../pages/User/UnavBar';

const Navbar = () => {
    const { token } = useAuth();

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {token ? <LNavbar /> : <UnavBar />}
            </div>
        </nav>
    );
};

export default Navbar;