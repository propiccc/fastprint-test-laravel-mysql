import React, { useState, useEffect } from 'react'
import { useAuth } from '../../Contexts/AuthContext';
import LoadingPage from '../../Components/Loading/LoadingPage';
import { Outlet, useNavigate } from 'react-router-dom';

const AuthMiddleware = () => {


    const Redirect = useNavigate();
    const { isAuthenticated, Loading } = useAuth()


    if (!isAuthenticated) {
        Redirect('/login');
    }


    return <Outlet />
}

export default AuthMiddleware
