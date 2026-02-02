// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { Link, redirect, useNavigate } from 'react-router-dom';
// import toast, { Toaster } from 'react-hot-toast';

// function Login() {

//     const navigate = useNavigate()
//     const [loading, setLoading] = useState(false)
//     const [Errors, setErrors] = useState(null);
//     const [Data, setData] = useState({
//         'username': "",
//         'password': ""
//     });

//     const HandleChange = (e) => {
//         var value = e.target.value;
//         var key = e.target.name;
//         setData(e => ({
//             ...e,
//             [key]: value
//         }))
//     }

//     const Login = async (e) => {

//         if (loading) {
//             const loadingToast = toast.loading('Wait The Process !!!');
//             setTimeout(() => {
//                 toast.dismiss(loadingToast);
//             }, 2500);
//             return;
//         }

//         e.preventDefault()
//         setLoading(true);
//         setErrors(null);

//         const formData = new FormData();
//         formData.append('username', Data.username)
//         formData.append('password', Data.password)

//         axios.post('/api/v1/auth/login', formData).then(res => {

//             if (res.data.status) {
//                 localStorage.setItem('authToken', 'Bearer ' + res.data.data.token);
//             }

//             setTimeout(() => {
//                 window.location.reload();
//             }, 1000)

//         }).catch(err => {
//             setLoading(false);
//             if (err.response?.data?.res.code == 422) {
//                 setErrors(err?.response?.data?.data);
//             } else {
//                 toast.error(err?.response?.data?.message);
//             }
//         }).finally(() => {
//             setLoading(false)
//         })

//     }

//     const ComLoading = () => {
//         return (
//             <div role="status">
//                 <svg aria-hidden="true" className="inline w-6 h-6 mr-2 text-white animate-spin dark:text-gray-800 fill-white dark:bg-transparent" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
//                     <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
//                     <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
//                 </svg>
//             </div>
//         )
//     }

//     return (
//         <div className={`h-screen flex items-center justify-center`}>
//             <Toaster />
//             <img src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxleHBsb3JlLWZlZWR8MTB8fHxlbnwwfHx8fHw%3D" className='absolute top-0 w-full h-screen object-fill -z-10' alt="" />
//             <div className=" bg-white flex p-5 rounded-lg shadow-xl">
//                 <div className="w-1/2 flex">
//                     <img
//                         src="https://tecdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
//                         className="bg-blue-700 rounded-lg object-contain"
//                         alt="Sample image"
//                     />
//                 </div>
//                 <div className="w-1/2 flex flex-col p-5">
//                     <span className='text-xl text-center font-semibold text-black'>Login Your Account Here!</span>
//                     <form onSubmit={Login} className="flex flex-col text-start mt-5">
//                         <div className="flex flex-col mb-10">
//                             <input type="text" id="username" className='focus:outline-none focus:border-b-blue-500 bg-transparent border-b-[2px] p-4 text-black transition-colors duration-200 text-lg placeholder-gray-400' placeholder='Username/Email' autoComplete='off' name='username' onChange={HandleChange} />
//                             {Errors?.username ? (
//                                 <div className="text-red-700 px-2 mt-2">
//                                     {Errors?.username?.map((item, index) => (
//                                         <li key={index} className='text-sm'>{item}</li>
//                                     ))}
//                                 </div>
//                             ) : null}
//                         </div>
//                         <div className="flex flex-col mb-10">
//                             <input type="password" id="password" className='focus:outline-none focus:border-b-blue-500 bg-transparent border-b-[2px] p-4 text-black transition-colors duration-200 text-lg placeholder-gray-400' placeholder='Password' autoComplete='off' name='password' onChange={HandleChange} />
//                             {Errors?.password ? (
//                                 <div className="text-red-700 px-2 mt-2">
//                                     {Errors?.password?.map((item, index) => (
//                                         <li key={index} className='text-sm'>{item}</li>
//                                     ))}
//                                 </div>
//                             ) : null}
//                         </div>
//                         <div className="flex justify-center w-fu ll mt-2 mb-5">
//                             <button className='bg-blue-700 hover:bg-blue-600 transition-all duration-200 text-white font-semibold shadow-white w-full p-2 rounded-lg active:scale-95' type='submit' disabled={loading}>{loading ? (<ComLoading />) : "Login"}</button>
//                         </div>
//                         <div className="flex w-full justify-start font-semibold">
//                             <Link className='text-gray-400 hover:text-black' to="/">Back To Home</Link>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Login

import React, { useState } from "react";
import { useLogin } from "../../Hooks/useAuthQuery";
import { useAuth } from "../../Contexts/AuthContext";
import { Navigate, Link } from "react-router-dom";

import ImgLogin from "../../Asset/img-login.png";
import { Toaster } from "react-hot-toast";

const Login = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const { isAuthenticated } = useAuth();
    const loginMutation = useLogin();

    // Redirect if already authenticated
    if (isAuthenticated) {
        return <Navigate to="/system/dashboard" replace />;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.username || !formData.password) {
            alert("Please fill in all fields");
            return;
        }

        // Execute login mutation
        loginMutation.mutate(formData);
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            <Toaster />
            {/* Left Section */}
            <div className="hidden md:flex flex-col items-center bg-reka-primary-light text-white px-10 pt-10">
                <img
                    src={ImgLogin}
                    alt="Login Illustration"
                    className="w-[600px] mb-8 drop-shadow-2xl"
                />
                <h1 className="text-3xl font-extrabold text-center">
                    Welcome Back, ready to empower your <br /> career journey
                    with <span className="font-bold">ReKa.id</span>
                </h1>
            </div>
            {/* Right Section */}
            <div className="flex flex-col justify-center items-center bg-gray-50 px-6 py-10">
                <div className="w-full max-w-md space-y-6">
                    <h2 className="text-center text-6xl font-bold text-reka-primary-light">
                        ReKa<span className="text-yellow-400">.</span>
                        <span className="text-reka-primary-light">id</span>
                    </h2>
                    <h3 className="text-center text-xl font-semibold text-gray-700">
                        Login to your account
                    </h3>

                    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                        <div className="space-y-3">
                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleChange}
                                disabled={loginMutation.isPending}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                            />

                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                disabled={loginMutation.isPending}
                                className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loginMutation.isPending}
                            className="w-full py-2 rounded-xl bg-reka-primary-light text-white font-semibold hover:bg-indigo-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loginMutation.isPending ? (
                                <div className="flex items-center justify-center">
                                    <svg
                                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        ></circle>
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        ></path>
                                    </svg>
                                    Signing in...
                                </div>
                            ) : (
                                "Continue"
                            )}
                        </button>

                        <div className="relative flex items-center py-2">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="mx-3 text-gray-400 text-sm">
                                or
                            </span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        <p className="text-center text-sm text-gray-600">
                            Don't have an account?{" "}
                            <a
                                href="/register"
                                className="text-reka-primary-light font-semibold hover:underline"
                            >
                                Register
                            </a>
                        </p>

                        <div className="flex justify-center pt-4 border-t border-gray-200">
                            <Link
                                to="/"
                                className="text-reka-primary-light font-semibold hover:underline flex items-center gap-2"
                            >
                                <span>←</span> Back to Home
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
