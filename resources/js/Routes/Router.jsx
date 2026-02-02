import React, { lazy, useState } from "react";
import { Routes, Route } from "react-router-dom";

// ? Default Component
import NotFound from "../Components/NotFound";
import NotFoundDashboard from "../Components/DashboardNotFound";

// ? Middleware
import MiddlwareLogin from "../Routes/middleware/Login";
import AuthMiddleware from "../Routes/middleware/AuthMiddleware";

// ? Auth Page
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";

// ? Landing Page
import Home from "../Pages/View/HomePage";
import TestDetail from "../Pages/Systems/DetailUITest";

// ? Dashboard Components
const DashboardLayout = lazy(() => import("../Layouts/DashboardLayout"));

// ? Main Layout
const MainLayout = lazy(() => import("../Layouts/MainLayout"));

const Router = () => {
    const [componentRegistry, setComponentRegistry] = useState({
        DashboardIndex: lazy(() => import("../Pages/Systems/Dashboard/Index")),
        UserIndex: lazy(() => import("../Pages/Systems/Master/Users/Index")),
        RoleIndex: lazy(() => import("../Pages/Systems/Master/Role/Index")),
        SettingRole: lazy(
            () => import("../Pages/Systems/Master/Role/SettingRole"),
        ),
        PermissionIndex: lazy(
            () => import("../Pages/Systems/Master/Permissions/Index"),
        ),
        AccessMenuIndex: lazy(
            () => import("../Pages/Systems/Master/AccessMenus/Index"),
        ),
        CategoryIndex: lazy(() => import("../Pages/Systems/Category/Index")),
        StatusIndex: lazy(() => import("../Pages/Systems/Status/Index")),
        ProductIndex: lazy(() => import("../Pages/Systems/Product/Index")),
    });

    // Component untuk render dynamic route
    const DynamicRoute = ({ componentName }) => {
        const Component = componentRegistry[componentName];
        if (!Component) {
            console.error(`Component ${componentName} not found in registry`);
            return <NotFoundDashboard />;
        }

        return <Component />;
    };

    return (
        <>
            <Routes>
                <Route path="/" element={<MainLayout />} />
                <Route path="/test" element={<TestDetail />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                {/* <Route path="/logout" element={<Logout />} /> */}

                <Route element={<AuthMiddleware />}>
                    <Route path="/system" element={<DashboardLayout />}>
                        <Route
                            path="dashboard"
                            element={DynamicRoute({
                                componentName: "DashboardIndex",
                            })}
                        />
                        <Route
                            path="master/user"
                            element={DynamicRoute({
                                componentName: "UserIndex",
                            })}
                        />
                        <Route
                            path="master/roles"
                            element={DynamicRoute({
                                componentName: "RoleIndex",
                            })}
                        />
                        <Route
                            path="master/roles/:uuid/setting-permission"
                            element={DynamicRoute({
                                componentName: "SettingRole",
                            })}
                        />
                        <Route
                            path="master/permissions"
                            element={DynamicRoute({
                                componentName: "PermissionIndex",
                            })}
                        />
                        <Route
                            path="category"
                            element={DynamicRoute({
                                componentName: "CategoryIndex",
                            })}
                        />
                        <Route
                            path="status"
                            element={DynamicRoute({
                                componentName: "StatusIndex",
                            })}
                        />
                        <Route
                            path="product"
                            element={DynamicRoute({
                                componentName: "ProductIndex",
                            })}
                        />
                        <Route path="*" element={<NotFoundDashboard />} />
                    </Route>
                </Route>

                {/* ClientRoute */}

                <Route path="/" element={<MainLayout />}>
                    {/* Child route: Home */}
                    <Route index element={<Login />} />
                </Route>
            </Routes>
        </>
    );
};

export default Router;
