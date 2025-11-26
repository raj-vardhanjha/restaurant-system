import { motion } from "framer-motion";

const variants = {
  initial: { opacity: 0, y: 12, filter: "blur(4px)" },
  in: { opacity: 1, y: 0, filter: "blur(0px)" },
  out: { opacity: 0, y: -12, filter: "blur(4px)" },
};

const transition = {
  duration: 0.35,
  ease: [0.22, 0.61, 0.36, 1],
};

export default function PageTransition({ children }) {
  return (
    <motion.main
      className="min-h-[calc(100vh-4rem)] px-4 py-6 md:px-8 md:py-8"
      initial="initial"
      animate="in"
      exit="out"
      variants={variants}
      transition={transition}
    >
      {children}
    </motion.main>
  );
}
