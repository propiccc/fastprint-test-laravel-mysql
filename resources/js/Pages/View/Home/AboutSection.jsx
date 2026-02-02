import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AboutUsImg from "../../../Asset/about-us.png";
import ServicesIcon1 from "../../../Asset/reka-services-1.png";
import ServicesIcon2 from "../../../Asset/reka-services-2.png";
import ServicesIcon3 from "../../../Asset/reka-services-3.png";

const services = [
  { icon: ServicesIcon1, label: "Webinar Series" },
  { icon: ServicesIcon2, label: "Career Prep Mastery" },
  { icon: ServicesIcon3, label: "Career Consultation" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex flex-col md:flex-row items-center justify-between gap-10 bg-gradient-to-br from-reka-primary-light via-reka-bg-reka-primary-light to-blue-400 rounded-3xl shadow-2xl overflow-visible min-h-[320px] xl:min-h-[28rem]"
        >
          {/* LEFT IMAGE */}
        <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full md:w-1/2 flex justify-center relative z-10"
        >
        <img
            src={AboutUsImg}
            alt="About ReKa.id"
            className="w-[260px] sm:w-[320px] md:w-[420px] lg:w-[450px] xl:w-[480px] rounded-3xl object-contain
                    -mt-6 md:-mt-16 lg:-mt-24 md:mr-0 md:ml-[-60px] mx-auto md:mx-0"
        />
        </motion.div>

          {/* RIGHT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:w-1/2 space-y-6 text-white relative z-10"
          >
            <h2 className="md:pt-3 lg:pt-0 text-4xl md:text-5xl lg:text-6xl font-extrabold text-yellow-300 drop-shadow-lg ml-3">
              About Us!
            </h2>
            <p className="px-3 text-justify text-white leading-relaxed text-base md:text-sm xl:text-lg">
              <span className="font-bold text-white">ReKa</span>
                <span className="font-bold text-reka-primary-yellow">.</span>
                <span className="font-bold text-white">id </span>
              adalah platform
              pengembangan skill profesional
              <span className="font-semibold"> one stop solution </span> yang membantu anak muda di Indonesia
              dalam mengembangkan skill menuju karir impian mereka.
              Memiliki tiga program unggulan yaitu{" "}
              <span className="font-semibold text-yellow-100">Webinar Series</span>,{" "}
              <span className="font-semibold text-yellow-100">Career Prep Mastery</span>, dan{" "}
              <span className="font-semibold text-yellow-100">Career Consultation</span>.
            </p>

            <div className="flex flex-wrap gap-3 mt-6 items-center px-4 pb-2">
              {services.map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium border border-white/30 transition-all hover:bg-white/30 hover:scale-105"
                >
                  <img src={item.icon} alt={item.label} className="w-5 h-5 object-contain" />
                  {item.label}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
