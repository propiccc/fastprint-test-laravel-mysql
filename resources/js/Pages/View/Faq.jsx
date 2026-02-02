import React, { useState } from "react";
import { motion } from "framer-motion";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          question: "Apa itu ReKa.id?",
          answer: "ReKa.id adalah platform pembelajaran dan mentoring yang dirancang untuk memberdayakan perjalanan karir Anda. Kami menyediakan berbagai program mulai dari career prep, webinar, hingga konsultasi personal dengan mentor berpengalaman.",
        },
        {
          question: "Bagaimana cara mendaftar di ReKa.id?",
          answer: "Anda dapat mendaftar melalui halaman Register dengan mengisi email dan password. Setelah mendaftar, Anda dapat langsung mengakses semua program dan layanan yang tersedia.",
        },
        {
          question: "Apakah saya perlu membership untuk mengakses konten?",
          answer: "Beberapa konten gratis dapat diakses oleh member terdaftar. Namun, untuk mengakses program premium seperti mentoring intensif dan webinar eksklusif, Anda perlu membeli paket yang tersedia.",
        },
      ],
    },
    {
      category: "Career Prep Mastery",
      questions: [
        {
          question: "Apa yang akan saya pelajari dalam Career Prep Mastery?",
          answer: "Program ini mencakup three core areas: CV Mentoring (persiapan CV yang impressive), Interview Simulation (simulasi wawancara HR), dan Portfolio Building (membangun portfolio yang kuat).",
        },
        {
          question: "Berapa lama durasi setiap mentoring session?",
          answer: "Setiap mentoring session berlangsung selama 60-90 menit tergantung pada fokus topik. Anda dapat menjadwalkan session sesuai dengan ketersediaan Anda.",
        },
        {
          question: "Apakah ada garansi atau jaminan uang kembali?",
          answer: "Kami menawarkan kepuasan pelanggan sebagai prioritas utama. Jika Anda tidak puas dengan layanan dalam 7 hari pertama, Anda dapat mengajukan refund penuh.",
        },
      ],
    },
    {
      category: "Webinar Series",
      questions: [
        {
          question: "Kapan webinar diadakan?",
          answer: "Webinar diadakan secara berkala dengan jadwal yang berbeda-beda. Anda dapat melihat jadwal lengkap di halaman Webinar Series dan mendaftar untuk sesi yang Anda minati.",
        },
        {
          question: "Apakah webinar direkam dan bisa ditonton ulang?",
          answer: "Ya, semua webinar direkam dan dapat ditonton kembali oleh peserta terdaftar. Namun, dilarang merekam atau menyebarkan konten webinar ke platform lain.",
        },
        {
          question: "Berapa biaya untuk mengikuti satu webinar?",
          answer: "Harga webinar bervariasi dari Rp 50.000 hingga Rp 150.000 tergantung pada topik dan pembicara. Anda akan mendapatkan akses seumur hidup ke rekaman webinar setelah membeli.",
        },
      ],
    },
    {
      category: "Career Consultation",
      questions: [
        {
          question: "Siapa yang bisa menjadi mentor konsultasi karir saya?",
          answer: "Tim mentor kami terdiri dari profesional berpengalaman dari berbagai industri dengan track record yang terbukti. Setiap mentor dipilih berdasarkan expertise dan kemampuan coaching mereka.",
        },
        {
          question: "Bagaimana cara menjadwalkan konsultasi?",
          answer: "Setelah membeli paket konsultasi, Anda dapat memilih slot jadwal yang tersedia melalui dashboard. Konsultasi dapat dilakukan via Zoom, Google Meet, atau platform video call lainnya.",
        },
        {
          question: "Apa yang akan kami bahas dalam konsultasi?",
          answer: "Konsultasi personal membahas arah karir Anda secara mendalam, termasuk identifikasi kekuatan/kelemahan, goal setting, strategi pencarian kerja, dan pengembangan soft skills.",
        },
      ],
    },
    {
      category: "Pembayaran & Refund",
      questions: [
        {
          question: "Metode pembayaran apa saja yang diterima?",
          answer: "Kami menerima berbagai metode pembayaran termasuk Transfer Bank, E-wallet (GCash, Dana, OVO, LinkAja), Kartu Kredit, dan cicilan tanpa bunga untuk pembelian tertentu.",
        },
        {
          question: "Berapa lama proses konfirmasi pembayaran?",
          answer: "Proses konfirmasi biasanya memakan waktu 1-5 menit. Jika pembayaran Anda belum terverifikasi dalam 30 menit, silakan hubungi tim customer service kami.",
        },
        {
          question: "Bagaimana cara mengajukan refund?",
          answer: "Anda dapat mengajukan refund melalui halaman My Account atau menghubungi customer service kami. Refund harus diajukan dalam 7 hari sejak pembelian dengan alasan yang valid.",
        },
      ],
    },
    {
      category: "Teknis & Akun",
      questions: [
        {
          question: "Bagaimana jika saya lupa password?",
          answer: "Klik pada tombol 'Forgot Password' di halaman login. Kami akan mengirimkan link reset password ke email Anda. Ikuti instruksi di email untuk membuat password baru.",
        },
        {
          question: "Bisakah saya mengubah email saya?",
          answer: "Ya, Anda dapat mengubah email melalui halaman Account Settings. Perubahan email memerlukan verifikasi melalui email lama dan baru Anda.",
        },
        {
          question: "Bagaimana cara menghubungi customer support?",
          answer: "Anda dapat menghubungi tim support kami melalui live chat di website, email support@reka.id, atau WhatsApp kami yang tersedia 24/7.",
        },
      ],
    },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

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
            Frequently Asked Questions
          </motion.h1>
          <motion.p
            className="text-lg text-gray-100 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Temukan jawaban untuk pertanyaan umum Anda tentang ReKa.id dan layanan kami.
          </motion.p>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {faqs.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
          >
            {/* CATEGORY TITLE */}
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
                {category.category}
              </h2>
              <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
            </div>

            {/* ACCORDION */}
            <div className="space-y-3">
              {category.questions.map((item, qIndex) => {
                const globalIndex = `${catIndex}-${qIndex}`;
                const isActive = activeIndex === globalIndex;

                return (
                  <motion.div
                    key={qIndex}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: qIndex * 0.05 }}
                  >
                    <button
                      onClick={() => toggleAccordion(globalIndex)}
                      className="w-full px-6 py-4 bg-white hover:bg-gray-50 transition-colors flex items-center justify-between text-left"
                    >
                      <span className="font-semibold text-gray-800">
                        {item.question}
                      </span>
                      <motion.svg
                        className="w-5 h-5 text-reka-primary flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        animate={{ rotate: isActive ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </motion.svg>
                    </button>

                    {/* ANSWER */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-gray-700 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* CTA SECTION */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-[#3173C8] to-[#3A7ED6] rounded-2xl p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Masih Ada Pertanyaan?
          </h3>
          <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
            Jangan ragu untuk menghubungi tim support kami. Kami siap membantu Anda 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@reka.id"
              className="px-8 py-3 bg-reka-primary-yellow text-reka-neutral-black rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Email Us
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-reka-primary rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Faq;
