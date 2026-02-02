import api from '../Utils/ApiAxios';

// // Base axios instance
// const api = axios.create({
//     baseURL: 'http://localhost:8000',
//     headers: {
//         'Content-Type': 'application/json',
//     },
// });

// // Request interceptor untuk menambahkan token
// api.interceptors.request.use(
//     (config) => {
//         const token = localStorage.getItem('auth_token');
//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }
//         return config;
//     },
//     (error) => {
//         return Promise.reject(error);
//     }
// );

// // Response interceptor untuk handle expired token
// api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error.response?.status === 401) {
//             localStorage.removeItem('auth_token');
//             localStorage.removeItem('user_data');
//             window.location.href = '/login';
//         }

//         if (error.response?.status === 403) {
//             toast.error('No Access')
//             window.location.href = '/system/dashboard';
//         }
//         return Promise.reject(error);
//     }
// );

// Auth API functions
export const authApi = {
    // Login
    login: async (credentials) => {
        const response = await api.post('/api/v1/login', credentials);
        return response.data;
    },

    // Get current user profile
    getProfile: async () => {
        const response = await api.post('/api/v1/auth/check');
        return response.data;
    },

    // Get user permissions
    getPermissions: async () => {
        const response = await api.post('/api/v1/auth/permissions');
        return response.data;
    },

    getMenu: async () => {
        const response = await api.post('/api/v1/menu');
        return response.data;
    },

    // Get user roles
    getRoles: async () => {
        const response = await api.post('/api/v1/auth/roles');
        return response.data;
    },

    // Refresh token
    refreshToken: async () => {
        const response = await api.post('/api/v1/auth/refresh');
        return response.data;
    },

    // Logout
    logout: async () => {
        const response = await api.post('/api/v1/auth/logout');
        return response.data;
    },
};

// Routes API
export const routesApi = {
    // Get user accessible routes
    getUserRoutes: async () => {
        const response = await api.post('/api/v1/auth/routes');
        return response.data;
    },

    // Get all available routes (admin only)
    getAllRoutes: async () => {
        const response = await api.post('/admin/routes');
        return response.data;
    },
};

