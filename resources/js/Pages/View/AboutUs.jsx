import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => {
  const teamMembers = [
    {
      name: "Tim Founder",
      role: "Visioner & Strategic Leader",
      description: "Memimpin visi dan strategi ReKa.id untuk memberdayakan perjalanan karir para profesional Indonesia.",
    },
    {
      name: "Tim Mentor",
      role: "Career Expert & Coach",
      description: "Mentor berpengalaman dari berbagai industri yang siap membimbing dan mengembangkan potensi karir Anda.",
    },
    {
      name: "Tim Developer",
      role: "Technology Innovation",
      description: "Mengembangkan platform teknologi terdepan untuk memberikan pengalaman belajar yang optimal.",
    },
  ];

  const values = [
    {
      title: "Empowerment",
      description: "Memberdayakan setiap individu untuk mencapai potensi karir terbaik mereka melalui pembelajaran dan mentoring yang berkualitas.",
    },
    {
      title: "Excellence",
      description: "Berkomitmen untuk memberikan layanan dan konten pembelajaran berkualitas tinggi yang sesuai dengan standar industri.",
    },
    {
      title: "Innovation",
      description: "Terus berinovasi dalam menyajikan metode pembelajaran dan teknologi terbaru untuk mendukung pengembangan karir.",
    },
    {
      title: "Community",
      description: "Membangun komunitas profesional yang saling mendukung dan berbagi pengalaman untuk pertumbuhan bersama.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      {/* HEADER */}
      <section className="bg-gradient-to-r from-[#3173C8] to-[#3A7ED6] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Tentang ReKa.id
          </motion.h1>
          <motion.p
            className="text-lg text-gray-100 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Platform pembelajaran dan mentoring yang memberdayakan perjalanan karir Anda menuju kesuksesan.
          </motion.p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* ABOUT SECTION */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
              Siapa Kami?
            </h2>
            <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
          </div>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <p className="mb-6 text-lg">
              ReKa.id adalah platform pembelajaran dan mentoring yang didedikasikan untuk memberdayakan perjalanan karir profesional Indonesia. Kami hadir dengan misi untuk menjembatani kesenjangan antara potensi individu dengan peluang karir yang ada di industri.
            </p>
            <p className="mb-6">
              Didirikan dengan visi untuk menciptakan ekosistem pembelajaran yang komprehensif, ReKa.id menyediakan berbagai program unggulan seperti Career Prep Mastery, Webinar Series, dan Career Consultation yang dirancang khusus untuk memenuhi kebutuhan pengembangan karir di era digital.
            </p>
            <p>
              Dengan dukungan mentor berpengalaman dari berbagai industri dan teknologi pembelajaran terdepan, kami berkomitmen untuk memberikan pengalaman belajar yang transformatif dan hasil yang terukur bagi setiap peserta.
            </p>
          </div>
        </motion.div>

        {/* VALUES SECTION */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
              Nilai-Nilai Kami
            </h2>
            <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-6 rounded-lg border hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="text-xl font-semibold text-reka-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* TEAM SECTION */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
              Tim Kami
            </h2>
            <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="text-center bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-20 h-20 bg-gradient-to-r from-[#3173C8] to-[#3A7ED6] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-reka-primary mb-2">
                  {member.name}
                </h3>
                <p className="text-reka-primary-yellow font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA SECTION */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-[#3173C8] to-[#3A7ED6] rounded-2xl p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Siap Memulai Perjalanan Karir Anda?
          </h3>
          <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan profesional yang telah mempercayakan pengembangan karir mereka bersama ReKa.id.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/career-prep"
              className="px-8 py-3 bg-reka-primary-yellow text-reka-neutral-black rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Mulai Sekarang
            </a>
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-reka-primary rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Hubungi Kami
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
