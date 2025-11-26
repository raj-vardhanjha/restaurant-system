import { motion } from "framer-motion";

export default function GlassPanel({ children, className = "", hoverable = true, delay = 0 }) {
  const baseClass =
    "rounded-2xl border border-[var(--border-soft)] bg-gradient-to-br from-[var(--bg-card)] to-slate-900/30 backdrop-blur-xl shadow-xl shadow-black/20 ";

  const hoverClass = hoverable
    ? "hover:shadow-2xl hover:shadow-black/40 hover:border-[var(--border-medium)]"
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={hoverable ? { y: -2 } : {}}
      className={baseClass + hoverClass + " " + className}
    >
      {children}
    </motion.div>
  );
}

