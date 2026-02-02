import React, { useState } from "react";
import { motion } from "framer-motion";
import { EnvelopeIcon, PhoneIcon, ClockIcon } from "@heroicons/react/24/outline";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const contactMethods = [
    {
      title: "Email",
      value: "idofficialreka@gmail.com",
      icon: EnvelopeIcon,
      link: "mailto:idofficialreka@gmail.com",
      description: "Kirim email untuk pertanyaan atau konsultasi"
    },
    {
      title: "WhatsApp",
      value: "+62 831-6659-6563",
      icon: PhoneIcon,
      link: "https://wa.me/6283166596563",
      description: "Chat langsung untuk respon cepat"
    },
    {
      title: "Response Time",
      value: "1-24 Jam",
      icon: ClockIcon,
      link: null,
      description: "Kami merespon dalam 1-24 jam kerja"
    }
  ];

  const officeHours = [
    { day: "Senin - Jumat", time: "09:00 - 18:00 WIB" },
    { day: "Sabtu", time: "09:00 - 15:00 WIB" },
    { day: "Minggu", time: "Closed" }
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
            Hubungi Kami
          </motion.h1>
          <motion.p
            className="text-lg text-gray-100 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kami siap membantu Anda dengan pertanyaan, konsultasi, atau dukungan yang Anda butuhkan.
          </motion.p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-16">
{/* CONTACT METHODS & OFFICE HOURS */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* CONTACT METHODS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
                Cara Menghubungi Kami
              </h2>
              <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
            </div>

            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-50 p-6 rounded-lg border hover:shadow-md transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <method.icon className="w-8 h-8 text-reka-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-reka-primary mb-1">
                        {method.title}
                      </h3>
                      {method.link ? (
                        <a
                          href={method.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base font-medium text-reka-primary hover:text-reka-primary-yellow block transition-colors mb-1"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-base font-medium text-reka-primary mb-1">
                          {method.value}
                        </p>
                      )}
                      <p className="text-gray-600 text-sm">
                        {method.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* OFFICE HOURS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
                Jam Operasional
              </h2>
              <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 h-fit">
              <div className="space-y-4">
                {officeHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-800">{schedule.day}</span>
                    <span className="text-reka-primary font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Catatan:</span> Untuk urgent support atau konsultasi di luar jam kerja,
                  Anda dapat menghubungi kami melalui WhatsApp. Kami akan merespon secepatnya.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

                {/* CTA SECTION */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-[#3173C8] to-[#3A7ED6] rounded-2xl p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Butuh Konsultasi Langsung?
          </h3>
          <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
            Jadwalkan konsultasi personal dengan tim mentor kami untuk mendiskusikan kebutuhan pengembangan karir Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:idofficialreka@gmail.com"
              className="px-8 py-3 bg-reka-primary-yellow text-reka-neutral-black rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Email Kami
            </a>
            <a
              href="https://wa.me/6283166596563"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-white text-reka-primary rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              WhatsApp Kami
            </a>
          </div>
        </motion.div>

        {/* CONTACT FORM */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-reka-primary mb-2">
              Kirim Pesan
            </h2>
            <div className="w-16 h-1 bg-reka-primary-yellow rounded-full"></div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-reka-primary focus:border-transparent"
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-reka-primary focus:border-transparent"
                    placeholder="Masukkan email Anda"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subjek
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-reka-primary focus:border-transparent"
                  placeholder="Subjek pesan Anda"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-reka-primary focus:border-transparent resize-none"
                  placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-reka-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all focus:outline-none focus:ring-2 focus:ring-reka-primary focus:ring-offset-2"
                >
                  Kirim Pesan
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactUs;
