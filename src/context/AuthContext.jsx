
import { createContext, useEffect, useState } from "react";
import api from "../api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = async (credentials) => {
        try {
            setLoading(true);

            const response = await api.post("/auth/login", credentials);

            setUser(response.data.user);

            return response.data;
        } finally {
            setLoading(false);
        }
    };

    const signup = async (credentials) => {
        try {
            setLoading(true);

            const response = await api.post("/auth/register", credentials);

            setUser(response.data.user);

            return response.data;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            setLoading(true);

            const response = await api.post("/auth/logout");

            setUser(null);

            return response.data;
        } finally {
            setLoading(false);
        }
    };

    const getUser = async () => {
        try {
            const response = await api.get("/auth/get-me");

            setUser(response.data.user);

            return response.data;
        } catch (error) {
            setUser(null);
            return null;
        }
    };

    // Restore user session when application starts
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                await getUser();
            } finally {
                setLoading(false);
            }
        };

        initializeAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                login,
                signup,
                logout,
                getUser,
                loading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
