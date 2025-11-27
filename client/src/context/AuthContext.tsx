import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface User {
    userId: string;
    role: 'CLIENT' | 'ADMIN';
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (token: string, role: 'CLIENT' | 'ADMIN') => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

    useEffect(() => {
        if (token) {
            // Decode token to get user info (simplified for MVP, ideally verify with backend)
            // For now, we'll trust the stored role or fetch profile if we had that endpoint
            // Let's assume we store role in localStorage too for simplicity in MVP
            const storedRole = localStorage.getItem('role') as 'CLIENT' | 'ADMIN';
            if (storedRole) {
                setUser({ userId: 'stored', role: storedRole }); // UserId is not critical for frontend display in MVP
            }
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);

    const login = (newToken: string, role: 'CLIENT' | 'ADMIN') => {
        localStorage.setItem('token', newToken);
        localStorage.setItem('role', role);
        setToken(newToken);
        setUser({ userId: 'current', role });
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
