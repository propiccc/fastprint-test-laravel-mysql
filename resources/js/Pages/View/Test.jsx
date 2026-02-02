import React, { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import {
    HomeIcon,
    DocumentTextIcon,
    BookOpenIcon,
    Squares2X2Icon,
    ChevronDownIcon,
} from '@heroicons/react/24/outline';
import LoadingPage from '../../Components/Loading/LoadingPage';

const Test = () => {
    return (
        <div className='bg-transparent'>
            {/* Nav End */}

            <div class="navbar bg-base-100 shadow-sm">
                <div class="flex-1">
                    <a class="btn btn-ghost text-xl">daisyUI</a>
                </div>
                <div class="flex gap-2">
                    <input type="text" placeholder="Search" class="input input-bordered w-24 md:w-auto" />
                    <div class="dropdown dropdown-end bg-white z-30">
                        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
                            <div class="w-10 rounded-full">
                                <img
                                    alt="Tailwind CSS Navbar component"
                                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                            </div>
                        </div>
                        <ul
                            tabindex="0"
                            class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li>
                                <a class="justify-between">
                                    Profile
                                    <span className='' class="badge">New</span>
                                </a>
                            </li>
                            <li><a>Settings</a></li>
                            <li><a>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            {/* Nav End */}

            {/* Main Layout Start */}
            <div className="flex h-[calc(100vh-64px)] bg-[#101453]">
                {/* Sidebar Start */}
                <div className="h-[calc(100vh-64px)] w-64 bg-[#101453] shadow-lg  py-4 flex flex-col">
                    <ul className="menu w-full bg-base-200 text-base-content bg-[#101453] text-white">
                        <li className='hover:bg-white hover:text-black'>
                            <Link to="/" className="flex items-center justify-between gap-2">
                                <div className="flex gap-x-3">
                                    <HomeIcon className="w-5 h-5" />
                                    <span>Dashboard</span>
                                </div>
                            </Link>
                        </li>

                        <li>
                            <details close>
                                <summary className="flex items-center justify-between gap-2 hover:bg-white hover:text-black">
                                    <div className="flex gap-x-3">
                                        <DocumentTextIcon className="w-5 h-5" />
                                        <span>Jurnal</span>
                                    </div>
                                </summary>
                                <ul>
                                    <li>
                                        <Link to="/journals">Jurnal Umum</Link>
                                    </li>
                                    <li>
                                        <details close>
                                            <summary className="flex items-center justify-between gap-2 hover:bg-white hover:text-black">
                                                <div className="flex gap-x-3">
                                                    <DocumentTextIcon className="w-5 h-5" />
                                                    <span>Jurnal</span>
                                                </div>
                                            </summary>
                                            <ul>
                                                <li className=''>
                                                    <Link to="/journals">Jurnal Umum</Link>
                                                </li>
                                                <li>
                                                    <Link to="/adjusting-journals">Jurnal Penyesuaian</Link>
                                                </li>
                                            </ul>
                                        </details>
                                    </li>
                                </ul>
                            </details>
                        </li>
                    </ul>
                </div>
                {/* Sidebar End */}


                <div className="w-full overflow-y-auto scrollbar-none">
                    {/* Componenet start */}
                    <div className={`bg-gray-300 h-[calc(100vh-64px)] px-2 py-5 lg:py-4 lg:p-4 transition-all duration-500 overflow-y-auto`}>
                        <Suspense fallback={<LoadingPage />}>
                            <Outlet />
                        </Suspense>
                    </div>
                    {/* Componenet end */}
                </div>
            </div>
            {/* Main Layout End */}

        </div>
    );
};

export default Test;
