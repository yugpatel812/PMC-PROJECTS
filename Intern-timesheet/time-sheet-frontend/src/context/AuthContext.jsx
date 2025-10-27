import React, { useState, createContext, useContext, useEffect, useMemo } from 'react';
import { loginUser as apiLogin } from '../api/timesheetService';

const AuthContext = createContext();
const AUTH_STORAGE_KEY = 'pmc_timesheet_auth';

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) {
            try {
                setUser(JSON.parse(stored));
            } catch (e) {
                localStorage.removeItem(AUTH_STORAGE_KEY);
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const userData = await apiLogin(email, password);
        
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        setUser(null);
    };

    const isManager = useMemo(() => user?.role === 'Manager', [user]);
    const isLoggedIn = useMemo(() => !!user, [user]);

    const contextValue = {
        user,
        isLoggedIn,
        isManager,
        login,
        logout,
        loading,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};