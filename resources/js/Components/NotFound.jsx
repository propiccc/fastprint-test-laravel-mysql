import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function NotFound() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-reka-primary to-[#3A7ED6] flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-40 h-40 bg-reka-primary-yellow/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.9, 0.6]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE - ILLUSTRATION */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full max-w-sm h-96 flex items-center justify-center">
              {/* Animated circles - BACKGROUND */}
              <motion.div
                className="absolute w-56 h-56 border-4 border-white/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute w-48 h-48 border-4 border-reka-primary-yellow/30 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute w-40 h-40 border-3 border-white/15 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />

              {/* 404 Text - FOREGROUND */}
              <motion.div
                className="relative z-20 text-center"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="text-8xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-reka-primary-yellow to-white drop-shadow-2xl">
                  404
                </div>
              </motion.div>

              {/* Floating icons */}
              <motion.div
                className="absolute top-0 left-0 text-4xl z-10"
                animate={{
                  y: [-40, 40, -40],
                  x: [-40, 40, -40]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                ⚠️
              </motion.div>
              <motion.div
                className="absolute bottom-0 right-0 text-4xl z-10"
                animate={{
                  y: [40, -40, 40],
                  x: [40, -40, 40]
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                ❓
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - CONTENT */}
          <motion.div
            className="flex flex-col items-start justify-center space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Heading */}
            <div className="space-y-3">
              <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <motion.div
                  className="w-12 h-1 bg-reka-primary-yellow"
                  initial={{ width: 0 }}
                  animate={{ width: 48 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
                <span className="text-sm font-bold text-reka-primary-yellow tracking-widest">OOPS!</span>
              </motion.div>

              <motion.h1
                className="text-5xl md:text-6xl font-extrabold text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Halaman Tidak
                <br />
                Ditemukan
              </motion.h1>
            </div>

            {/* Description */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <p className="text-lg text-white/90 leading-relaxed">
                Maaf, halaman yang Anda cari telah hilang di alam semesta digital kami.
              </p>
              <p className="text-base text-white/80">
                Jangan khawatir, kami siap membimbing Anda kembali ke jalur yang benar.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-6 w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Link
                to="/"
                className="px-8 py-4 bg-reka-primary-yellow text-reka-primary font-bold rounded-lg hover:shadow-2xl transition-all duration-300 text-center hover:scale-105 hover:-translate-y-1"
              >
                Kembali ke Beranda
              </Link>
              <Link
                to="/faq"
                className="px-8 py-4 bg-white/20 backdrop-blur-md text-white font-bold rounded-lg hover:bg-white/30 transition-all duration-300 text-center border border-white/30 hover:scale-105 hover:-translate-y-1"
              >
                Lihat FAQ
              </Link>
            </motion.div>

            {/* Additional info */}
            <motion.div
              className="pt-4 text-white/70 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <p>Kode Error: <span className="font-mono font-bold text-reka-primary-yellow">404</span></p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}

export default NotFound
