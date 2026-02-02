import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BgPattern from "../../../Asset/bg-pattern.png";
import ServicesIcon1 from "../../../Asset/reka-services-1.png";
import ServicesIcon2 from "../../../Asset/reka-services-2.png";
import ServicesIcon3 from "../../../Asset/reka-services-3.png";

const services = [
  {
    icon: ServicesIcon1,
    title: "Webinar Series",
    desc: "Ikuti sesi interaktif yang membahas tren industri terkini dan strategi sukses membangun karier.",
    path: "/webinar-series",
  },

    {
    icon: ServicesIcon2,
    title: "Career Prep Mastery",
    desc: "Mentoring intensif untuk mempersiapkan CV, wawancara, dan portofolio agar siap menghadapi dunia kerja.",
    path: "/career-prep-mastery",
  },

  {
    icon: ServicesIcon3,
    title: "Career Consultation",
    desc: "Konsultasi personal dengan mentor berpengalaman untuk menentukan arah karier sesuai minat dan tujuanmu.",
    path: "/career-consultant",
  },
];

const ProgramSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-center opacity-90"
        style={{
          backgroundImage: `url(${BgPattern})`,
          backgroundSize: "cover",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-5xl font-extrabold text-reka-primary text-center mb-6 md:mb-6"
        >
          Program Unggulan Kami
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-center text-black text-md md:text-xl max-w-2xl mx-auto mb-12"
        >
          Temukan program terbaik untuk mengembangkan kariermu dari persiapan hingga konsultasi profesional.
        </motion.p>

        {/* PROGRAM CARDS */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {services.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="bg-white rounded-[2rem] shadow-lg p-8 flex flex-col items-center text-center
                         hover:shadow-2xl transition-all duration-300 border border-reka-primary-soft/20
                         hover:-translate-y-1 cursor-pointer"
              onClick={() => navigate(item.path)}
            >
              <div className="mb-6">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-48 h-48 md:w-56 md:h-56 object-contain"
                />
              </div>

              <h3 className="bg-reka-primary-light text-white font-semibold text-base md:text-lg px-5 py-2 rounded-full inline-block mb-4 shadow-md">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-[260px]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramSection;
