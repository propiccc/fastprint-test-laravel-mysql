import React from 'react'
import { ChevronLeftIcon } from '@heroicons/react/24/solid'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function DashboardNotFound() {
    return (
        <motion.div
            className="flex flex-col justify-center items-center bg-gradient-to-br from-gray-50 via-white to-gray-50 rounded-lg shadow-2xl h-full min-h-screen p-6 md:p-12 relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 right-20 w-32 h-32 bg-reka-primary/5 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 6, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-10 left-20 w-40 h-40 bg-reka-primary-yellow/5 rounded-full blur-3xl"
                    animate={{
                        scale: [1.3, 1, 1.3],
                        opacity: [0.4, 0.7, 0.4]
                    }}
                    transition={{ duration: 7, repeat: Infinity }}
                />
            </div>

            {/* Content */}
            <div className="w-full max-w-2xl text-center space-y-8 relative z-10">
                {/* Illustration */}
                <motion.div
                    className="flex justify-center py-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative w-48 h-48 flex items-center justify-center">
                        {/* Animated circles - BACKGROUND */}
                        <motion.div
                            className="absolute w-48 h-48 border-4 border-reka-primary/30 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute w-40 h-40 border-4 border-reka-primary-yellow/40 rounded-full"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute w-32 h-32 border-3 border-reka-primary/20 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Center element - FOREGROUND */}
                        <motion.div
                            className="relative z-20 flex items-center justify-center"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <div className="text-7xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-reka-primary to-reka-primary-yellow drop-shadow-lg">
                                404
                            </div>
                        </motion.div>

                        {/* Floating icons - MIDDLE */}
                        <motion.div
                            className="absolute top-0 left-0 text-3xl z-10"
                            animate={{
                                y: [-30, 30, -30],
                                x: [-30, 30, -30]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            ⚠️
                        </motion.div>
                        <motion.div
                            className="absolute bottom-0 right-0 text-3xl z-10"
                            animate={{
                                y: [30, -30, 30],
                                x: [30, -30, 30]
                            }}
                            transition={{ duration: 5, repeat: Infinity }}
                        >
                            ❓
                        </motion.div>
                    </div>
                </motion.div>

                {/* CONTENT */}
                <motion.div
                    className="space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <motion.div
                        className="inline-block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <span className="text-sm font-bold text-reka-primary tracking-widest bg-reka-primary/10 px-4 py-2 rounded-full">
                            HALAMAN TIDAK DITEMUKAN
                        </span>
                    </motion.div>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-reka-primary">
                        Ups! Halaman Tidak Ada
                    </h1>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                        Halaman yang Anda cari tidak ada atau telah dipindahkan. Tim kami mungkin sedang mengerjakan sesuatu yang hebat di sini!
                    </p>
                </motion.div>

                {/* BUTTONS */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2 border-2 border-reka-primary text-reka-primary hover:bg-reka-primary hover:text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1"
                    >
                        <span>Ke Halaman Utama</span>
                    </Link>
                </motion.div>

                {/* Error code */}
                <motion.div
                    className="text-center text-gray-400 text-sm pt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <p>Error Code: <span className="text-reka-primary font-mono font-bold">404_NOT_FOUND</span></p>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default DashboardNotFound;
