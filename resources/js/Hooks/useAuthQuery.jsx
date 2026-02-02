import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../Services/AuthApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// Query Keys
export const AUTH_QUERY_KEYS = {
    profile: "auth-profile",
    permissions: "auth-permissions",
    roles: "auth-roles",
    routes: "auth-routes",
    menus: "auth-menu",
};

// Custom hook for login
export const useLogin = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.login,
        onSuccess: (data) => {
            // Store token and user data
            if (data.data.token) {
                localStorage.setItem("auth_token", data.data.token);
            }
            if (data.data.user) {
                localStorage.setItem(
                    "user_data",
                    JSON.stringify(data.data.user)
                );
            }

            // Invalidate and refetch auth-related queries
            queryClient.invalidateQueries({
                queryKey: [AUTH_QUERY_KEYS.profile],
            });
            queryClient.invalidateQueries({
                queryKey: [AUTH_QUERY_KEYS.permissions],
            });
            queryClient.invalidateQueries({
                queryKey: [AUTH_QUERY_KEYS.roles],
            });
            queryClient.invalidateQueries({
                queryKey: [AUTH_QUERY_KEYS.menus],
            });
            queryClient.invalidateQueries({
                queryKey: [AUTH_QUERY_KEYS.routes],
            });

            // Show success message
            toast.success("Login berhasil!");
            // Navigate to dashboard
            setTimeout(() => {
                // navigate('/system/dashboard');
                window.location.reload();
            }, 400);
        },
        onError: (error) => {
            const errorMessage = error.response?.data?.message || "Login gagal";
            toast.error(errorMessage);
            localStorage.removeItem("user_data");
            localStorage.removeItem("auth_token");
        },
    });
};

// Custom hook for logout
export const useLogout = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.logout,
        onSuccess: () => {
            // Clear local storage
            localStorage.removeItem("auth_token");
            localStorage.removeItem("user_data");

            // Clear all queries
            queryClient.clear();

            // Show success message
            toast.success("Logout berhasil!");

            // Navigate to login
            setTimeout(() => {
                window.location.reload();
            }, 400);
        },
        onError: (error) => {
            // Even if logout fails, clear local data
            localStorage.removeItem("auth_token");
            localStorage.removeItem("user_data");
            queryClient.clear();

            const errorMessage =
                error.response?.data?.message || "Logout gagal";
            toast.error(errorMessage);

            navigate("/login");
        },
    });
};

// Custom hook for getting user profile
export const useProfile = () => {
    return useQuery({
        queryKey: [AUTH_QUERY_KEYS.profile],
        queryFn: authApi.getProfile,
        enabled: !!localStorage.getItem("auth_token"), // Only fetch if token exists
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 1,
    });
};

// Custom hook for getting user permissions
export const usePermissions = () => {
    return useQuery({
        queryKey: [AUTH_QUERY_KEYS.permissions],
        queryFn: authApi.getPermissions,
        enabled: !!localStorage.getItem("auth_token"),
        staleTime: 10 * 60 * 1000, // 10 minutes
        retry: 1,
    });
};

export const useGetMenu = () => {
    return useQuery({
        queryKey: [AUTH_QUERY_KEYS.menus],
        queryFn: authApi.getMenu,
        enabled: !!localStorage.getItem("auth_token"),
        staleTime: 10 * 60 * 1000, // 10 minutes
        retry: 1,
    });
};

// Custom hook for getting user roles
export const useRoles = () => {
    return useQuery({
        queryKey: [AUTH_QUERY_KEYS.roles],
        queryFn: authApi.getRoles,
        enabled: !!localStorage.getItem("auth_token"),
        staleTime: 10 * 60 * 1000, // 10 minutes
        retry: 1,
    });
};

// Custom hook for getting user routes
export const useUserRoutes = () => {
    return useQuery({
        queryKey: [AUTH_QUERY_KEYS.routes],
        queryFn: authApi.getUserRoutes,
        enabled: !!localStorage.getItem("auth_token"),
        staleTime: 15 * 60 * 1000, // 15 minutes
        retry: 1,
    });
};
