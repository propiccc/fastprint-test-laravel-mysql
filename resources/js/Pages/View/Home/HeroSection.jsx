import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CarouselImg from "../../../Asset/carousel-img.png";

const HeroSection = () => {
  // Variants untuk animasi text dan image
  const textVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const imageVariant = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut", delay: 0.3 } },
  };

  const buttonVariant = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 8px 20px rgba(255, 236, 3, 0.4)",
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <section className="bg-gradient-to-r from-[#3173C8] to-[#3A7ED6] text-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* LEFT SIDE - TEXT */}
        <motion.div
          className="md:w-1/2 flex flex-col items-center justify-center text-center space-y-6"
          initial="hidden"
          animate="visible"
          variants={textVariant}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Empower Your Career Journey With{" "}
            <span className="text-white">ReKa</span>
            <span className="text-reka-primary-yellow">.</span>
            <span className="text-white">id</span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-100 max-w-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            Begin Your Path to Professional Excellence and Success with ReKa.id.
          </motion.p>

          <motion.div variants={buttonVariant} whileHover="hover">
            <Link
              to="/info-loker"
              className="px-20 py-3 bg-reka-yellow-light text-reka-neutral-black rounded-xl hover:bg-reka-yellow-dark transition-all duration-300 font-extrabold"
            >
              Show Us More!
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - IMAGE */}
        <motion.div
          className="md:w-1/2"
          variants={imageVariant}
          initial="hidden"
          animate="visible"
        >
          <motion.img
            src={CarouselImg}
            alt="Career Growth"
            className="w-full max-w-2xl mx-auto drop-shadow-2xl"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
