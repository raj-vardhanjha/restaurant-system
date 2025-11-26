import { motion } from "framer-motion";

export default function Button({
  children,
  className = "",
  variant = "primary",
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden";

  const styles = {
    primary:
      "bg-gradient-to-r from-[var(--accent)] to-orange-500 text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 focus:ring-orange-400",
    ghost:
      "bg-transparent border-2 border-[var(--border-soft)] text-[var(--text-main)] hover:bg-slate-800/50 hover:border-[var(--border-medium)] focus:ring-slate-500",
  };

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98, y: 0 }}
      className={base + " " + styles[variant] + " " + className}
      {...rest}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}

