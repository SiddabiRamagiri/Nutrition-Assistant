import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserData from './pages/User/UserData';
import SuggestedNutrition from './pages/Plans/SuggestedNutrition';
import NewPlan from './pages/Plans/NewPlan';
import NewSuggestion from './pages/Plans/NewSuggestion';
import LandingPage from './pages/LandingPage';
import { useAuth } from './context/AuthContext';

// Helper component for protected routes
const ProtectedRoute = ({ children }) => {
    const { token, loading } = useAuth();
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }
    return token ? children : <Navigate to="/login" replace />;
};

// Helper component for guest-only routes
const PublicRoute = ({ children }) => {
    const { token, loading } = useAuth();
    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }
    return !token ? children : <Navigate to="/home" replace />;
};

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 font-sans">
                <Navbar />
                <main className="container mx-auto px-4 py-8">
                    <Routes>
                        {/* Public landing page */}
                        <Route path="/" element={<LandingPage />} />

                        {/* Guest routes */}
                        <Route path="/login" element={
                            <PublicRoute>
                                <Login />
                            </PublicRoute>
                        } />
                        <Route path="/register" element={
                            <PublicRoute>
                                <Register />
                            </PublicRoute>
                        } />

                        {/* Protected dashboard and profile routes */}
                        <Route path="/home" element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        } />
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <SuggestedNutrition />
                            </ProtectedRoute>
                        } />
                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <UserData />
                            </ProtectedRoute>
                        } />
                        <Route path="/plans/new" element={
                            <ProtectedRoute>
                                <NewPlan />
                            </ProtectedRoute>
                        } />
                        <Route path="/suggestions/new" element={
                            <ProtectedRoute>
                                <NewSuggestion />
                            </ProtectedRoute>
                        } />

                        {/* Fallback route */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;