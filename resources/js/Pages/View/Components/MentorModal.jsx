import { motion } from "framer-motion";

const MentorModal = ({ mentor, onClose, onBook, actionButtons}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-white rounded-xl p-6 max-w-md w-full shadow-lg"
      >
        {/* HEADER */}
        <div className="flex gap-4 items-start">
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-24 h-24 object-cover rounded-xl"
          />
          <div>
            <h3 className="font-bold text-xl">{mentor.name}</h3>
            <p className="text-neutral-600">{mentor.position}</p>
          </div>
        </div>

        {/* DETAIL */}
        <p className="text-neutral-700 mt-4 leading-relaxed">
          {mentor.background}
        </p>

        {/* SPECIALIZATION */}
        <div className="mt-3 text-sm text-neutral-600">
          <strong>Spesialisasi:</strong> {mentor.specialization}
        </div>

        {/* EXPERIENCE + RATING */}
        <div className="flex items-center gap-3 mt-3">
          <span className="px-3 py-1 bg-neutral-100 rounded-lg text-sm">
            {mentor.experience}
          </span>
        </div>

        {/* CTA */}
        <div className="flex justify-end mt-6 gap-3">
          <button
            className="px-4 py-2 text-neutral-600 hover:text-black"
            onClick={onClose}
          >
            Close
          </button>

        {actionButtons.map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              className="px-4 py-2 bg-reka-primary text-white rounded-lg font-semibold hover:bg-reka-primary-light"
            >
              {btn.label}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MentorModal;
