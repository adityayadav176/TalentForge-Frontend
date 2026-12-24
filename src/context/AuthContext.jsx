import { createContext, useState } from "react";
import api from "../api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const login = async (credentials) => {
        try {
            setLoading(true);

            const response = await api.post("/auth/login", credentials);

            setUser(response.data.user);

            return response.data;
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const signup = async(credentials) => {
        try {
            setLoading(true);
            const response = await api.post("/auth/register", credentials);
            setUser(response.data.user);
            return response.data;
        } catch (error) {
            throw error
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthContext.Provider value={{ user, setUser, login, loading, signup }}>
            {children}
        </AuthContext.Provider>
    );
};