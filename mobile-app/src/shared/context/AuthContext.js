import React, { createContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [userRole, setUserRole] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkPersistentLogin();
    }, []);

    const checkPersistentLogin = async () => {
        try {
            const refreshToken = await SecureStore.getItemAsync('refreshToken');
            if (refreshToken) {
                const decoded = jwtDecode(refreshToken);
                if (decoded.exp * 1000 > Date.now()) {
                    setUserRole(await SecureStore.getItemAsync('userRole'));
                } else {
                    await logout();
                }
            }
        } catch (error) {
            console.error(error);
        }
        setIsLoading(false);
    };

    const login = async (accessToken, refreshToken, role) => {
        await SecureStore.setItemAsync('accessToken', accessToken);
        await SecureStore.setItemAsync('refreshToken', refreshToken);
        await SecureStore.setItemAsync('userRole', role);
        setUserRole(role);
    };

    const logout = async () => {
        await SecureStore.deleteItemAsync('accessToken');
        await SecureStore.deleteItemAsync('refreshToken');
        await SecureStore.deleteItemAsync('userRole');
        setUserRole(null);
    };

    return (
        <AuthContext.Provider value={{ userRole, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};