import React from 'react'
import { motion } from 'framer-motion'

const Preloader = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const dotVariants = {
    hidden: { opacity: 0.2, scale: 0.6 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
      },
    }),
  }

  const orbitVariants = {
    rotate: {
      rotate: 360,
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  }

  const pulseVariants = {
    pulse: {
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.5,
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#3173C8] via-[#5B9FD6] to-[#3A7ED6] flex flex-col items-center justify-center z-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-10 right-20 w-32 h-32 bg-white/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-40 h-40 bg-reka-primary-yellow/5 rounded-full blur-3xl"
          animate={{
            scale: [1.5, 1, 1.5],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Animated orbits and center circle */}
        <div className="relative w-40 h-40 flex items-center justify-center mb-12">
          {/* Outer orbit */}
          <motion.div
            className="absolute w-40 h-40 border-2 border-transparent border-t-white/40 border-r-white/20 rounded-full"
            variants={orbitVariants}
            animate="rotate"
          />

          {/* Middle orbit */}
          <motion.div
            className="absolute w-28 h-28 border-2 border-transparent border-b-reka-primary-yellow/50 border-l-reka-primary-yellow/20 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Inner orbit */}
          <motion.div
            className="absolute w-16 h-16 border-2 border-transparent border-t-white/60 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />

          {/* Center circle with pulse */}
          <motion.div
            className="absolute w-12 h-12 bg-gradient-to-br from-reka-primary-yellow to-orange-300 rounded-full shadow-lg"
            variants={pulseVariants}
            animate="pulse"
          />

          {/* Floating dots */}
          <motion.div
            className="absolute top-0 left-1/2 w-3 h-3 bg-white rounded-full -translate-x-1/2 shadow-lg"
            animate={{
              y: [-60, -80, -60],
              opacity: [1, 0.5, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute right-0 top-1/2 w-2 h-2 bg-reka-primary-yellow rounded-full -translate-y-1/2 shadow-lg"
            animate={{
              x: [60, 80, 60],
              opacity: [1, 0.5, 1],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </div>

        {/* Logo or Brand Name */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6, ease: 'backOut' }}
        >
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-2">
            ReKa<span className="text-reka-primary-yellow">.</span>
            <span className="text-white">id</span>
          </h2>
          <div className="h-1 w-12 bg-gradient-to-r from-reka-primary-yellow to-orange-300 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Animated dots text */}
        <motion.div
          className="flex items-center gap-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-reka-primary-yellow rounded-full"
              custom={i}
              variants={dotVariants}
            />
          ))}
        </motion.div>

        {/* Loading text */}
        <motion.p
          className="text-white/80 text-sm md:text-base font-medium mt-8 tracking-widest"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          MEMUAT KONTEN
        </motion.p>

        {/* Progress bar */}
        <motion.div
          className="mt-6 w-32 h-1 bg-white/10 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-reka-primary-yellow via-orange-300 to-reka-primary-yellow rounded-full"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>

        {/* Additional info text */}
        <motion.p
          className="text-white/50 text-xs mt-6 font-light"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Sedang mempersiapkan pengalaman terbaik untuk Anda...
        </motion.p>
      </div>
    </div>
  )
}

export default Preloader
