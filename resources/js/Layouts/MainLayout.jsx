import React, { useState, useEffect } from "react";
import LoadingPage from "./MainPartials/LoadingPage";
import { NavLink, Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion"
import Navbar from "./MainPartials/Navbar";
import Footer from "./MainPartials/Footer";
import { useAuth } from "../Contexts/AuthContext";

const MainLayout = () => {
    const [ready, setReady] = useState(false)
    const { isAuthenticated, loading, roleData } = useAuth();

    // useEffect(() => {
    //     const checkReady = async () => {
    //         try {

    //             await document.fonts.ready

    //             await new Promise(r => setTimeout(r, 1000))

    //             await new Promise(requestAnimationFrame)

    //             setReady(true)
    //         } catch {
    //             setReady(true)
    //         }
    //     }

    //     checkReady()
    // }, [])

    return (
        <div className="flex flex-col min-h-screen relative overflow-hidden">
            <AnimatePresence>
                {loading && <LoadingPage />}
            </AnimatePresence>

            <Navbar loading={loading} roleName={roleData?.[0]?.name ?? null} isAuthenticated={isAuthenticated} />
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default MainLayout;
