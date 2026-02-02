import React, { useState, useRef, useEffect } from "react";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion, useInView } from "framer-motion";
import "swiper/css";
import axios from "../../../Utils/ApiAxios";
import { useQuery } from "@tanstack/react-query";

const TestimonialSection = () => {
  const [current, setCurrent] = useState(0);
  const [imageLoadStatus, setImageLoadStatus] = useState({}); // track image load
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Fetch testimonials
  const fetchTestimonials = async () => {
    const res = await axios.get("/api/v1/landing/testimonials");
    return res.data.data || [];
  };

  const { data: apiTestimonials = [], isLoading, isError, error } = useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
    staleTime: 5 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });

  const testimonials = React.useMemo(
    () =>
      apiTestimonials.map((t, i) => ({
        id: t.uuid || t.id || i,
        name: t.name || "Anonymous",
        role: t.position || "User",
        image: t.image_path || "",
        rating: Math.min(5, Math.max(1, t.rating || 5)),
        review: t.message || "No testimonial available.",
      })),
    [apiTestimonials]
  );

  // Preload images
  useEffect(() => {
    testimonials.forEach((t) => {
      if (!t.image) return setImageLoadStatus((prev) => ({ ...prev, [t.id]: false }));

      const img = new Image();
      img.src = t.image;
      img.onload = () => setImageLoadStatus((prev) => ({ ...prev, [t.id]: true }));
      img.onerror = () => setImageLoadStatus((prev) => ({ ...prev, [t.id]: false }));
    });
  }, [testimonials]);

  const active = testimonials[current] || testimonials[0];
  const slideCount = testimonials.length;

  if (isLoading) return <p className="py-20 text-center">Loading testimonials...</p>;
  if (isError) return <p className="py-20 text-center text-red-500">Failed to load testimonials.</p>;
  if (!slideCount) return <p className="py-20 text-center text-yellow-600">No testimonials available yet.</p>;

  // Responsive slides per view
  const getSlidesPerView = () => {
    const w = window.innerWidth;
    if (w >= 1280) return Math.min(5, slideCount);
    if (w >= 1024) return Math.min(4, slideCount);
    if (w >= 768) return Math.min(3, slideCount);
    return Math.min(2, slideCount);
  };

  const slidesPerView = getSlidesPerView();
  const shouldLoop = slideCount > slidesPerView;

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
<motion.h2
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="text-4xl md:text-5xl font-extrabold text-reka-primary-light mb-4"
>
  What They Say About Us
</motion.h2>

<motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
  className="text-gray-600 mb-12 max-w-2xl mx-auto"
>
  Dengar langsung dari mereka yang telah merasakan manfaat ReKa.id dalam perjalanan karir mereka
</motion.p>

        {/* Main Card */}
        <div className="relative">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-4xl mx-auto relative overflow-hidden transition-all duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 -z-0"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-100 rounded-full blur-3xl opacity-30 -z-0"></div>

            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              {/* IMAGE */}
              <div className="relative flex-shrink-0 w-48 h-64 p-1.5 rounded-[3rem] shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300 bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-white flex items-center justify-center">
                  {active && imageLoadStatus[active.id] !== false ? (
                    <img
                      src={active.image}
                      alt={active.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={() =>
                        setImageLoadStatus((prev) => ({ ...prev, [active.id]: false }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500 text-5xl">
                      {active?.name?.charAt(0) || "?"}
                    </div>
                  )}
                </div>
              </div>

              {/* CONTENT */}
              <div className="flex-1 space-y-4">
                <div className="flex gap-1 justify-center md:justify-start">
                  {[...Array(active?.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-gray-700 text-lg md:text-xl leading-relaxed italic">
                  "{active?.review || "No message available."}"
                </blockquote>
                <div className="pt-4 border-t border-gray-200 text-center md:text-left">
                  <h4 className="font-bold text-xl text-reka-primary-light">{active?.name || "Anonymous"}</h4>
                  <p className="text-gray-500 text-sm">{active?.role || "User"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* MINI SWIPER */}
          <div className="mt-10">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={16}
              loop={shouldLoop}
              speed={3000}
              autoplay={
                slideCount > 1
                  ? { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: false }
                  : false
              }
              slidesPerView={slidesPerView}
              breakpoints={{
                0: { slidesPerView: Math.min(2, slideCount) },
                640: { slidesPerView: Math.min(2, slideCount) },
                768: { slidesPerView: Math.min(3, slideCount) },
                1024: { slidesPerView: Math.min(4, slideCount) },
                1280: { slidesPerView: Math.min(5, slideCount) },
              }}
              onSlideChange={(swiper) => setCurrent(swiper.realIndex % slideCount)}
            >
              {testimonials.map((t) => (
                <SwiperSlide key={t.id}>
                  <div
                    className={`bg-white rounded-2xl p-4 shadow-md w-full text-left transition-transform duration-300 ${
                      t.id === active?.id
                        ? "scale-105 opacity-100 shadow-xl"
                        : "opacity-70"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      {imageLoadStatus[t.id] !== false ? (
                        <img
                          src={t.image}
                          alt={t.name}
                          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                          loading="lazy"
                          onError={() =>
                            setImageLoadStatus((prev) => ({ ...prev, [t.id]: false }))
                          }
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-semibold flex-shrink-0">
                          {t.name.charAt(0)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h5 className="font-semibold text-sm text-gray-800 truncate">{t.name}</h5>
                        <p className="text-xs text-gray-500 truncate">{t.role}</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-2">{t.review}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
