import { motion } from "framer-motion"

const LoadingPage = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center
                 bg-gradient-to-r from-[#3173C8] to-[#3A7ED6]"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }} // cinematic easing
    >
      <h1 className="text-6xl font-extrabold text-white tracking-wide">
        Reka
        <span className="text-reka-primary-yellow">.</span>
        id
      </h1>
    </motion.div>
  )
}

export default LoadingPage
