import React, { createContext, useContext, useEffect, useState } from "react";
import {
    useGetMenu,
    usePermissions,
    useProfile,
    useRoles,
} from "../Hooks/useAuthQuery";

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [Perm, setPerm] = useState([]);

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    // Get user profile with React Query
    const {
        data: profileData,
        isLoading: profileLoading,
        error: profileError,
    } = useProfile();
    const {
        data: roleData,
        isLoading: roleLoading,
        error: roleError,
    } = useRoles();
    const {
        data: permissionData,
        isLoading: permissionLoading,
        error: permissionError,
    } = usePermissions();
    const {
        data: menusData,
        isLoading: menusLoading,
        error: menusError,
        isPending: menuPending,
    } = useGetMenu();

    useEffect(() => {
        const token = localStorage.getItem("auth_token");
        const userData = localStorage.getItem("user_data");

        if (token) {
            setIsAuthenticated(true);
            if (userData) {
                setUser(JSON.parse(userData));
            }
        }

        setLoading(false);
    }, []);

    // Update user data when profile is fetched
    useEffect(() => {
        if (profileData?.data && profileData?.data.user) {
            setUser(profileData.data.user);
            localStorage.setItem(
                "user_data",
                JSON.stringify(profileData.data.user)
            );
        }
    }, [profileData]);

    useEffect(() => {
        if (permissionData?.data) {
            const perms = permissionData.data.map((perm) => perm.name);
            setPerm(perms);
        }
    }, [permissionData]);

    // Handle profile error
    useEffect(() => {
        if (profileError) {
            setIsAuthenticated(false);
            setUser(null);
            localStorage.removeItem("auth_token");
            localStorage.removeItem("user_data");
        }
    }, [profileError]);

    const login = (token, userData) => {
        localStorage.setItem("auth_token", token);
        localStorage.setItem("user_data", JSON.stringify(userData));
        setIsAuthenticated(true);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("user_data");
        setIsAuthenticated(false);
        setUser(null);
    };

    const checkPerm = (perm_name) => {
        var dataPerm = Perm.includes(perm_name);
        return dataPerm;
    };


    const value = {
        isAuthenticated,
        user,
        loading:
            loading ||
            profileLoading ||
            roleLoading ||
            permissionLoading ||
            menusLoading,
        login,
        logout,
        checkPerm,
        permissionData: Perm,
        roleData: roleData?.data,
        profileData: profileData?.data,
        menusData: menusData?.data,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};
