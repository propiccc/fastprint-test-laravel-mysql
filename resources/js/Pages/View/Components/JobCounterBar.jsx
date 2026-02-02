import { motion } from "framer-motion";

const JobCounterBar = ({ total }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-white shadow-md border rounded-xl p-4 flex items-center justify-between"
    >
      <h2 className="text-lg font-semibold">Total Jobs</h2>

      <motion.span
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 150 }}
        className="px-4 py-1 bg-blue-600 text-white rounded-full text-sm font-bold"
      >
        {total}
      </motion.span>
    </motion.div>
  );
};

export default JobCounterBar;
