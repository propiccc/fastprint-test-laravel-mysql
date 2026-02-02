import axios from "axios";
import toast from "react-hot-toast";

const appMode = import.meta.env.VITE_APP_MODE;

// Base axios instance
const api = axios.create({
    baseURL: "http://localhost:8000",
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor untuk menambahkan token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("auth_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

// Response interceptor untuk handle expired token
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("auth_token");
            localStorage.removeItem("user_data");
            window.location.href = "/login";
        }

        if (error.response?.status === 403) {
            toast.error("No Access");
            window.location.href = "/system/dashboard";
        }
        return Promise.reject(error);
    },
);

export default api;
