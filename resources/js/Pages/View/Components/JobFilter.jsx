import { motion } from "framer-motion";

const JobFilter = ({ activeFilter, onChange }) => {
  const filters = ["All", "Internship", "Part-time", "Full-time"];

  return (
    <div className="flex gap-3 mb-6">
      {filters.map((filter) => (
        <motion.button
          key={filter}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(filter)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition
            ${
              activeFilter === filter
                ? "bg-reka-primary text-white shadow-sm"
                : "bg-white border border-gray-300"
            }`}
        >
          {filter}
        </motion.button>
      ))}
    </div>
  );
};

export default JobFilter;
