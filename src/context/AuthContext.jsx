import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // null means not logged in
    const [isLoading, setIsLoading] = useState(false);

    const login = async (email, password) => {
        setIsLoading(true);
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                setUser({ id: '1', name: 'Alex Founder', email, role: 'founder' });
                setIsLoading(false);
                resolve(true);
            }, 1000);
        });
    };

    const signup = async (name, email, password, role) => {
        setIsLoading(true);
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                setUser({ id: '2', name, email, role });
                setIsLoading(false);
                resolve(true);
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isLoading, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
