import React, { useCallback, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLogout } from "../../Hooks/useAuthQuery";

const Navbar = ({ isAuthenticated, loading, roleName }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [programOpen, setProgramOpen] = useState(false);
    const [helpOpen, setHelpOpen] = useState(false);

    const Logout = useLogout();

    const HandleLogout = useCallback(() => {
        Logout.mutate();
    }, [Logout]);

    const navItemClass =
        "hover:text-reka-primary transition-colors whitespace-nowrap";

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            {/* CONTAINER */}
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* LEFT — LOGO */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="btn btn-ghost lg:hidden"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6 text-reka-primary"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h12M4 18h16"
                                />
                            </svg>
                        </button>

                        <NavLink
                            to="/"
                            className="text-3xl font-extrabold text-reka-primary-light whitespace-nowrap"
                        >
                            ReKa
                            <span className="text-reka-yellow-light">.</span>id
                        </NavLink>
                    </div>

                    {/* CENTER — MAIN MENU (DESKTOP) */}
                    <div className="hidden lg:flex">
                        <ul className="menu menu-horizontal gap-5 font-semibold text-gray-800">
                            <li>
                                <NavLink to="/" className={navItemClass}>
                                    Home
                                </NavLink>
                            </li>

                            <li>
                                <details>
                                    <summary className={navItemClass}>
                                        Program
                                    </summary>
                                    <ul className="p-2 bg-white rounded-md shadow-md">
                                        <li>
                                            <NavLink to="/webinar-series">
                                                Webinar Series
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/career-consultant">
                                                Career Consultation
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/career-prep-mastery">
                                                Career Prep Mastery
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/job-listing">
                                                Lowongan Kerja
                                            </NavLink>
                                        </li>
                                    </ul>
                                </details>
                            </li>
                            <li>
                                <NavLink
                                    to="/resume-builder"
                                    className={navItemClass}
                                >
                                    CV Builder
                                </NavLink>
                            </li>

                            <li>
                                <details>
                                    <summary className={navItemClass}>
                                        Bantuan
                                    </summary>
                                    <ul className="p-2 bg-white rounded-md shadow-md">
                                        <li>
                                            <NavLink to="/faq">
                                                FAQ
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/about">
                                                About Us
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink to="/contact">
                                                Contact Us
                                            </NavLink>
                                        </li>
                                    </ul>
                                </details>
                            </li>

                            {isAuthenticated && !loading && (
                                <li>
                                    <NavLink
                                        to="/video-mentoring"
                                        className={navItemClass}
                                    >
                                        Video Record Mentoring
                                    </NavLink>
                                </li>
                            )}

                            {isAuthenticated && !loading && (
                                <li>
                                    <NavLink
                                        to="/booking-history"
                                        className={navItemClass}
                                    >
                                        Booking History
                                    </NavLink>
                                </li>
                            )}
                        </ul>
                    </div>

                    {/* RIGHT — ACTIONS (DESKTOP) */}
                    <div className="hidden lg:flex items-center gap-2">
                        {isAuthenticated &&
                            !loading &&
                            roleName === "admin" && (
                                <NavLink
                                    to="/system/dashboard"
                                    className="w-full px-4 py-2 border border-reka-primary text-reka-primary rounded-lg hover:bg-reka-primary hover:text-white hover:border-white duration-300"
                                >
                                    Dashboard Admin
                                </NavLink>
                            )}

                        {!isAuthenticated && !loading && (
                            <NavLink
                                to="/login"
                                className="px-5 py-2 border border-reka-primary text-reka-primary rounded-lg
                hover:bg-reka-primary hover:text-white transition"
                            >
                                Login
                            </NavLink>
                        )}

                        {isAuthenticated && !loading && (
                            <button
                                onClick={HandleLogout}
                                className="px-5 py-2 border border-reka-primary text-reka-primary rounded-lg
                hover:bg-reka-primary hover:text-white transition"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* MOBILE MENU */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden bg-white shadow-md border-t"
                    >
                        <ul className="menu p-4 space-y-2 text-gray-800">
                            <li>
                                <NavLink to="/">Home</NavLink>
                            </li>

                            <li>
                                <button
                                    onClick={() => setProgramOpen(!programOpen)}
                                    className="flex justify-between w-full font-medium"
                                >
                                    Program
                                    <ChevronDown
                                        className={`h-4 transition-transform ${
                                            programOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <AnimatePresence>
                                    {programOpen && (
                                        <motion.ul
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{
                                                opacity: 1,
                                                height: "auto",
                                            }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="pl-4 mt-2 space-y-1 text-sm"
                                        >
                                            <li>
                                                <NavLink to="/webinar-series">
                                                    Webinar Series
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/career-consultant">
                                                    Career Consultation
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/career-prep-mastery">
                                                    Career Prep Mastery
                                                </NavLink>
                                            </li>
                                        </motion.ul>
                                    )}
                                </AnimatePresence>
                            </li>

                            <li>
                                <NavLink to="/job-listing">
                                    Lowongan Kerja
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/resume-builder">
                                    CV Builder
                                </NavLink>
                            </li>
                            <li>
                                <button
                                    onClick={() => setHelpOpen(!helpOpen)}
                                    className="flex justify-between w-full font-medium"
                                >
                                    Bantuan
                                    <ChevronDown
                                        className={`h-4 transition-transform ${
                                            helpOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <AnimatePresence>
                                    {helpOpen && (
                                        <motion.ul
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{
                                                opacity: 1,
                                                height: "auto",
                                            }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="pl-4 mt-2 space-y-1 text-sm"
                                        >
                                            <li>
                                                <NavLink to="/faq">
                                                    FAQ
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/about">
                                                    About Us
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink to="/contact">
                                                    Contact Us
                                                </NavLink>
                                            </li>
                                        </motion.ul>
                                    )}
                                </AnimatePresence>
                            </li>

                            {isAuthenticated && !loading && (
                                <li>
                                    <NavLink
                                        to="/video-mentoring"

                                    >
                                        Video Record Mentoring
                                    </NavLink>
                                </li>
                            )}

                            {isAuthenticated && !loading && (
                                <li>
                                    <NavLink
                                        to="/booking-history"

                                    >
                                        Booking History
                                    </NavLink>
                                </li>
                            )}

                            {isAuthenticated &&
                                !loading &&
                                roleName === "admin" && (
                                    <NavLink
                                        to="/system/dashboard"
                                        className="w-full px-4 py-2 border border-reka-primary text-reka-primary rounded-lg hover:bg-reka-primary hover:text-white hover:border-white duration-300"
                                    >
                                        Dashboard Admin
                                    </NavLink>
                                )}

                            {!isAuthenticated && !loading && (
                                <li>
                                    <NavLink
                                        to="/login"
                                        className="block px-4 py-2 border border-reka-primary text-reka-primary rounded-lg"
                                    >
                                        Login
                                    </NavLink>
                                </li>
                            )}

                            {isAuthenticated && !loading && (
                                <li>
                                    <button
                                        onClick={HandleLogout}
                                        className="w-full px-4 py-2 border border-reka-primary text-reka-primary rounded-lg"
                                    >
                                        Logout
                                    </button>
                                </li>
                            )}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
