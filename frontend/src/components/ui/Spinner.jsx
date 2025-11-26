import { motion } from "framer-motion";

export default function Spinner() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="inline-block h-5 w-5"
    >
      <div className="h-full w-full rounded-full border-[3px] border-slate-600 border-t-[var(--accent)] shadow-lg shadow-orange-500/30" />
    </motion.div>
  );
}

