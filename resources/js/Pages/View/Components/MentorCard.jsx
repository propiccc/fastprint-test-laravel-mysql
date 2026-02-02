import { motion } from "framer-motion";

const MentorCard = ({ mentor, onMore, actionButtons, handleGetDetail }) => {
    const formatRupiah = (value) =>
        `Rp ${new Intl.NumberFormat("id-ID", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value || 0)}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border rounded-xl p-4 flex gap-4 items-start bg-white shadow-sm hover:shadow-md transition cursor-pointer"
        >
            {/* IMAGE */}
            <img
                src={mentor.image}
                alt={mentor.name}
                className="w-24 h-24 rounded-xl object-cover"
            />

            {/* INFO */}
            <div className="flex-1">
                <h3 className="font-bold text-lg">{mentor.name}</h3>
                <p className="text-sm text-neutral-600">{mentor.position}</p>

                {/* SPECIALIZATION */}
                {/* <p className="text-sm text-neutral-600 mt-1 truncate">
          {mentor.specialization}
        </p> */}

                {/* +MORE */}
                <button
                    className="text-reka-primary text-sm font-semibold hover:underline mt-1"
                    onClick={onMore}
                >
                    +more
                </button>

                {/* TAGS */}
                <div className="flex items-center gap-3 mt-3 text-sm">
                    <span className=" py-1 bg-neutral-100 rounded-lg">
                        Pengalaman: {mentor.experience}
                    </span>
                </div>

                {/* PRICE + CTA */}
                <div className="flex items-center justify-between mt-4">
                    <p className="font-bold">{formatRupiah(mentor.price)}</p>

                    {/* {actionButtons.map((btn, idx) => (
                        <button
                            key={idx}
                            onClick={btn.onClick}
                            className="px-4 py-2 bg-reka-primary text-white rounded-lg font-semibold hover:bg-reka-primary-light"
                        >
                            {btn.label}
                        </button>
                    ))} */}
                    <button
                        onClick={() => handleGetDetail(mentor)}
                        className="px-4 py-2 bg-reka-primary text-white rounded-lg font-semibold hover:bg-reka-primary-light"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default MentorCard;
