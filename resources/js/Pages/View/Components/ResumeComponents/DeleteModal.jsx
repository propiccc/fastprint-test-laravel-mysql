import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const DeleteModal = ({ open, title, description, onCancel, onConfirm }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-black/40" onClick={onCancel}></div>

          <motion.div
            initial={{ scale: 0.98, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 10 }}
            className="bg-white rounded-lg p-6 z-10 w-full max-w-md"
          >
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-sm text-slate-600 mb-4">{description}</p>

            <div className="flex justify-end gap-3">
              <button onClick={onCancel} className="btn btn-ghost">
                Cancel
              </button>
              <button onClick={onConfirm} className="btn btn-error">
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeleteModal;
