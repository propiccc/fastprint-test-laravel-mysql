export const fetchUserRoutes = async () => {
    try {
        const token = localStorage.getItem('auth_token');
        const response = await fetch('/api/user/routes', {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch routes');
        }

        const data = await response.json();
        return data.routes || [];
    } catch (error) {
        console.error('Error fetching user routes:', error);
        return [];
    }
};

// Untuk caching routes
export const getCachedRoutes = () => {
    const cached = localStorage.getItem('user_routes');
    return cached ? JSON.parse(cached) : null;
};

export const setCachedRoutes = (routes) => {
    localStorage.setItem('user_routes', JSON.stringify(routes));
};

// Filter routes berdasarkan permission
export const filterRoutesByPermission = (routes, userPermissions) => {
    return routes.filter(route => {
        if (!route.permission) return true;
        return userPermissions.includes(route.permission);
    });
};
