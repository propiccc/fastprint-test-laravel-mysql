import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import LoadingPage from '../Components/Loading/LoadingPage';
import Sidebar from './Partials/Sidebar'
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../Utils/ApiAxios';
import toast, { Toaster } from 'react-hot-toast';
import FormLoading from '../Components/Loading/FormLoading';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useAuth } from '../Contexts/AuthContext';
import { useLogout } from '../Hooks/useAuthQuery';
import { ChevronDownIcon, UserIcon } from '@heroicons/react/24/solid';
import axios from 'axios';



const DashboardLayout = () => {

    const { roleData, profileData, menusData,  loading} = useAuth();



    const Logout = useLogout();

    const HandleLogout = useCallback(() => {
        Logout.mutate()
    }, [])

    // const { data, isPending, isError, isLoading } = useQuery({
    //     queryKey: ['access_menu'], queryFn: getMenu,
    //     staleTime: 1000 * 30,
    //     retry: 2,
    //     refetchOnWindowFocus: false
    // })

    if (loading) {
        return <LoadingPage />
    }

    return (
        <div className='bg-transparent'>
            {/* Nav End */}

            <Toaster />
            <div class="navbar shadow-sm px-2   ">
                <div class="flex-1">
                    <a href='/' class="btn btn-ghost text-xl">Underground</a>
                </div>
                <div class="flex gap-2 items-center">
                    {/* <input type="checkbox" onClick={() => setIsDevTool(e => !e)} checked={isDevTool} class="toggle toggle-lg" /> */}
                    <div class="dropdown dropdown-end bg-white z-30">
                        <span className='text-sm align-middle mr-2'>{profileData?.user?.name}</span>
                        <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
                            <div class="w-10 rounded-full">
                                <UserIcon className='w-10 text-black' />
                            </div>
                        </div>
                        <ul
                            tabindex="0"
                            class="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-white">
                            <li>
                                <a class="justify-between">
                                    Profile
                                    <span className='' class="badge">New</span>
                                </a>
                            </li>
                            <li><a>Settings</a></li>
                            <li onClick={HandleLogout}><a>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            {/* Nav End */}

            {/* Main Layout Start */}
            <div className="flex h-[calc(100vh-64px)] bg-[#101453]">
                {/* Sidebar Start */}
                <Sidebar menuData={menusData} />
                {/* Sidebar End */}


                <div className="w-full overflow-y-auto scrollbar-none">
                    {/* Componenet start */}
                    <div className={`bg-gray-300 h-[calc(100vh-64px)] px-2 py-5 lg:py-4 lg:p-4 transition-all duration-500 overflow-y-auto`}>
                        <Suspense fallback={<LoadingPage />}>
                            <Outlet />
                            <div className="z-30">
                                <ReactQueryDevtools initialIsOpen={false} />
                            </div>

                        </Suspense>
                    </div>
                    {/* Componenet end */}
                </div>w
            </div>
            {/* Main Layout End */}

        </div>
    );
};

export default DashboardLayout;
