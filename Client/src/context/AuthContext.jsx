import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Configure axios base URL for deployment
axios.defaults.baseURL = import.meta.env.VITE_API_URL || '';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('userToken') || null);
    const [loading, setLoading] = useState(true);

    // Configure axios defaults and interceptors
    useEffect(() => {
        const requestInterceptor = axios.interceptors.request.use(
            (config) => {
                const storedToken = localStorage.getItem('userToken');
                if (storedToken) {
                    config.headers.Authorization = `Bearer ${storedToken}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.request.eject(requestInterceptor);
        };
    }, []);

    // Fetch user profile on load if token exists
    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                const response = await axios.get('/api/users/profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(response.data);
            } catch (err) {
                console.error('Failed to load profile, clearing token:', err);
                localStorage.removeItem('userToken');
                setToken(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [token]);

    const login = async (newToken, userData) => {
        localStorage.setItem('userToken', newToken);
        setToken(newToken);
        if (userData) {
            setUser(userData);
        } else {
            // Fetch profile if no userData passed
            try {
                const res = await axios.get('/api/users/profile', {
                    headers: { Authorization: `Bearer ${newToken}` }
                });
                setUser(res.data);
            } catch (err) {
                console.error(err);
            }
        }
    };

    const register = async (newToken, userData) => {
        localStorage.setItem('userToken', newToken);
        setToken(newToken);
        if (userData) {
            setUser(userData);
        }
    };

    const logout = () => {
        localStorage.removeItem('userToken');
        setToken(null);
        setUser(null);
    };

    const updateProfile = (updatedUser) => {
        setUser(updatedUser);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
