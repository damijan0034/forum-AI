
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import api from "../api/api.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Provera prijavljenog korisnika
    const checkAuth = async () => {
        try {
            const response = await api.get("/auth/me");
            setUser(response.data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Login
    const login = async (email, password) => {
        const response = await api.post("/auth/login", {
            email,
            password
        });

        setUser(response.data.user);
    };

    // Register
    const register = async (username, email, password) => {
        const response = await api.post("/auth/register", {
            username,
            email,
            password
        });

        return response.data;
    };

    // Update Profile
    const updateProfile = async (username, email) => {
        const response = await api.put("/users/profile", {
            username,
            email
        });

        setUser(response.data);

        return response.data;
    };

    // Logout
    const logout = async () => {
        await api.post("/auth/logout");
        setUser(null);
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                updateProfile
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook
export const useAuth = () => {
    return useContext(AuthContext);
};
