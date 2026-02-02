import React from "react";
import { motion } from "framer-motion";

const ServiceCard = ({ item, index, actionButtons }) => {
    const [isActive, setIsActive] = React.useState(false);

    const formatRupiah = (value) =>
        `Rp ${new Intl.NumberFormat("id-ID", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value || 0)}`;

    const isUpcoming = item.status === "upcoming";

    return (
        <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="relative group card card-bordered rounded-xl shadow-md hover:shadow-xl transition overflow-hidden cursor-pointer"
            onMouseEnter={() => setIsActive(true)}
            onMouseLeave={() => setIsActive(false)}
            onClick={() => setIsActive((prev) => !prev)}
        >
            {/* IMAGE — hide if upcoming */}
            {!isUpcoming && (
                <motion.figure
                    className="rounded-t-xl overflow-hidden"
                    whileHover={{ opacity: 0.7 }}
                    transition={{ duration: 0.25 }}
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-40 sm:h-48 object-cover"
                    />
                </motion.figure>
            )}

            {/* BODY */}
            <div className="card-body p-4">
                <h3 className="font-semibold text-lg text-neutral-800 leading-tight">
                    {item.title}
                </h3>

                {(item.class_date || item.webinar_date) && (
                    <div className="text-sm text-neutral-600 mt-1">
                        {item.class_date ?? item.webinar_date}
                    </div>
                )}

                <div className="flex items-center gap-2 text-sm text-neutral-600 mt-2">
                    <span className="font-bold text-reka-primary">
                        {formatRupiah(item.price)}
                    </span>
                </div>
            </div>

            {/* CTA HOVER — disabled for upcoming */}
            {!isUpcoming && actionButtons?.length > 0 && (
                <motion.div
                    animate={{ opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`
      absolute inset-0 flex flex-col items-center justify-center
      bg-black/40 backdrop-blur-md p-4 gap-3
      ${isActive ? "pointer-events-auto" : "pointer-events-none"}
    `}
                >
                    {actionButtons.map((btn, idx) => (
                        <button
                            key={idx}
                            onClick={(e) => {
                                e.stopPropagation();
                                btn.onClick();
                            }}
                            className="btn btn-sm w-40 bg-reka-primary text-white border-none"
                        >
                            {btn.label}
                        </button>
                    ))}
                </motion.div>
            )}
        </motion.div>
    );
};

export default ServiceCard;
