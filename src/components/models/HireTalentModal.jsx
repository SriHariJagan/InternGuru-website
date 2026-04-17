import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import HireTalent from "../Forms/HireTalent"; // your form

const HireTalentModal = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* MODAL */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 40 }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-5xl h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative"
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-1 shadow"
              >
                <X />
              </button>

              {/* FORM */}
              <HireTalent />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HireTalentModal;