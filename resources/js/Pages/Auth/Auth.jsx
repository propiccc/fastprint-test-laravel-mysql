import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { useLogin } from '../../Hooks/useAuthQuery';
import { useAuth } from '../../Contexts/AuthContext';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import ImgLogin from '../../Asset/img-login.png';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  
  // Login States
  const [loginFormData, setLoginFormData] = useState({
    username: '',
    password: '',
  });
  const { isAuthenticated } = useAuth();
  const loginMutation = useLogin();

  // Register States
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerErrors, setRegisterErrors] = useState(null);
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  // Redirect auth
  if (isAuthenticated) {
    return <Navigate to="/system/dashboard" replace />;
  }

  // Login Handlers
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginFormData.username || !loginFormData.password) {
      alert('Please fill in all fields');
      return;
    }
    loginMutation.mutate(loginFormData);
  };

  // Register Handlers
  const handleRegisterChange = (e) => {
    const value = e.target.value;
    const key = e.target.name;
    setRegisterData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleRegisterSubmit = async (e) => {
    if (registerLoading) {
      const loadingToast = toast.loading('Wait The Process !!!');
      setTimeout(() => {
        toast.dismiss(loadingToast);
      }, 2500);
      return;
    }

    e.preventDefault();
    setRegisterLoading(true);
    setRegisterErrors(null);

    const formData = new FormData();
    formData.append('email', registerData.email);
    formData.append('username', registerData.username);
    formData.append('password', registerData.password);
    formData.append('password_confirmation', registerData.password_confirmation);

    axios
      .post('/api/v1/auth/register', formData)
      .then((res) => {
        toast.success('Register success!');
        setTimeout(() => {
          setIsLogin(true);
        }, 1000);
      })
      .catch((err) => {
        setRegisterLoading(false);
        if (err.response?.data?.res.code == 422) {
          setRegisterErrors(err?.response?.data?.data.errors);
        } else {
          toast.error(err?.response?.data?.message || 'Register failed');
        }
      })
      .finally(() => {
        setRegisterLoading(false);
      });
  };

  const ComLoading = () => {
    return (
      <div role="status">
        <svg
          aria-hidden="true"
          className="inline w-6 h-6 mr-2 text-white animate-spin fill-white"
          viewBox="0 0 100 101"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor"
          />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill"
          />
        </svg>
      </div>
    );
  };

//   Frammer Motion
  const slideVariants = {
    illustration: {
      left: {
        initial: { x: 0 },
        animate: { x: 0 },
        exit: { x: '100%' }
      },
      right: {
        initial: { x: 0 },
        animate: { x: 0 },
        exit: { x: '-100%' }
      }
    },
    form: {
      left: {
        initial: { x: 0 },
        animate: { x: 0 },
        exit: { x: '-100%' }
      },
      right: {
        initial: { x: 0 },
        animate: { x: 0 },
        exit: { x: '100%' }
      }
    }
  };

  const formVariants = {
    initial: { scale: 0.9, opacity: 0, y: 20 },
    animate: { 
      scale: 1, 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    exit: { 
      scale: 0.9, 
      opacity: 0, 
      y: -20,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gray-50">
      <Toaster position="top-right" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen relative">
        <AnimatePresence mode="wait">
          <motion.div
            // key={`illustration-${isLogin ? 'left' : 'right'}`}
            
            className={`hidden md:flex flex-col items-center justify-center bg-reka-primary-light text-white px-10 pt-10 absolute top-0 bottom-0 w-1/2 ${
              isLogin ? 'left-0' : 'right-0'
            }z-10`}
            initial={{ x: isLogin ? 0 : '100%' }}
            animate={{ x: isLogin ? 0 : '100%' }}
            exit={{ x: isLogin ? '100%' : 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              delay: 0.3,
              duration: 0.6,
              ease: "easeOut"
            }}
          >
            <motion.img
              src={ImgLogin}
              alt="Illustration"
              className="w-[600px] mb-8 drop-shadow-2xl"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                delay: 0.4,
                duration: 0.7,
                type: "spring",
                stiffness: 80
              }}
            />
            <motion.h1 
              className="text-3xl font-extrabold text-center"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                delay: 0.6,
                duration: 0.6
              }}
            >
              {isLogin ? (
                <>
                  Welcome Back, ready to empower your <br /> career journey with{' '}
                  <span className="font-bold">ReKa.id</span>
                </>
              ) : (
                <>
                  Welcome, ready to empower your <br /> career journey with{' '}
                  <span className="font-bold">ReKa.id</span>
                </>
              )}
            </motion.h1>
          </motion.div>
        </motion.div>
      </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div
            key={`form-container-${isLogin ? 'right' : 'left'}`}
            className={`flex flex-col justify-center items-center bg-gray-50 px-6 py-10 absolute top-0 bottom-0 w-full md:w-1/2 ${
              isLogin ? 'right-0' : 'left-0'
            }z-20` }
            initial={{ x: isLogin ? '100%' : 0 }}
            animate={{ x: isLogin ? '100%' : 0 }}
            exit={{ x: isLogin ? 0 : '100%' }}
            transition={{ 
              duration: 0.8, 
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
          >
          <div className="w-full max-w-md space-y-6">
            <motion.h2 
              className="text-center text-6xl font-bold text-reka-primary-light"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: 0.2,
                type: "spring",
                stiffness: 100
              }}
            >
              ReKa<span className="text-yellow-400">.</span>
              <span className="text-reka-primary-light">id</span>
            </motion.h2>
            
            <motion.h3 
              className="text-center text-xl font-semibold text-gray-700"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {isLogin ? 'Login to your account' : 'Create your account'}
            </motion.h3>

            <AnimatePresence mode="wait">
              {isLogin ? (
                <motion.form 
                  key="login-form"
                  className="mt-6 space-y-4" 
                  onSubmit={handleLoginSubmit}
                  variants={formVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.div className="space-y-3">
                    <motion.input
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      id="username"
                      name="username"
                      type="text"
                      placeholder="Username"
                      value={loginFormData.username}
                      onChange={handleLoginChange}
                      disabled={loginMutation.isPending}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                    />

                    <motion.input
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Password"
                      value={loginFormData.password}
                      onChange={handleLoginChange}
                      disabled={loginMutation.isPending}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                    />
                  </motion.div>

                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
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
                      'Continue'
                    )}
                  </motion.button>

                  <motion.div 
                    className="relative flex items-center py-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-3 text-gray-400 text-sm">or</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                  </motion.div>

                  <motion.p 
                    className="text-center text-sm text-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    Don't have an account?{' '}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setIsLogin(false)}
                      className="text-reka-primary-light font-semibold hover:underline"
                    >
                      Register
                    </motion.button>
                  </motion.p>
                </motion.form>
              ) : (
                <motion.form 
                  key="register-form"
                  onSubmit={handleRegisterSubmit} 
                  className="mt-6 space-y-4"
                  variants={formVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.div className="space-y-4">
                    <motion.input
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      type="text"
                      name="username"
                      value={registerData.username}
                      onChange={handleRegisterChange}
                      placeholder="Username"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                      required
                    />

                    <motion.input
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      type="email"
                      name="email"
                      value={registerData.email}
                      onChange={handleRegisterChange}
                      placeholder="Email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                      required
                    />

                    <motion.input
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      type="password"
                      name="password"
                      value={registerData.password}
                      onChange={handleRegisterChange}
                      placeholder="Password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                      required
                    />

                    <motion.input
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      type="password"
                      name="password_confirmation"
                      value={registerData.password_confirmation}
                      onChange={handleRegisterChange}
                      placeholder="Confirm Password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-reka-primary-light focus:outline-none text-sm"
                      required
                    />
                  </motion.div>

                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={registerLoading}
                    className="w-full bg-[#3173C8] text-white py-3 rounded-lg hover:bg-[#285fa8] transition font-semibold flex justify-center items-center"
                  >
                    {registerLoading ? <ComLoading /> : 'Continue'}
                  </motion.button>

                  <motion.p 
                    className="text-sm text-center mt-6 text-gray-600"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    Already have an account?{' '}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setIsLogin(true)}
                      className="text-reka-primary-light font-semibold hover:underline"
                    >
                      Login
                    </motion.button>
                  </motion.p>
                </motion.form>
              )}
            </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AuthPage;