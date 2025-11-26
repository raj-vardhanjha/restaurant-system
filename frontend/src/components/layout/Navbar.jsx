import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-2xl bg-gradient-to-b from-slate-950/95 to-slate-950/70 border-b border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--accent)] via-orange-400 to-orange-500 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-orange-500/20"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(249, 115, 22, 0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              RS
            </motion.div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
                Restaurant
              </span>
              <span className="text-[0.65rem] text-[var(--text-muted)] font-medium">
                Book • Order • Track
              </span>
            </div>
          </Link>
        </motion.div>

        <nav className="flex items-center gap-2 md:gap-4 text-xs md:text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/booking", label: "Book Table" },
            { to: "/menu", label: "Order" },
            { to: "/staff/kitchen", label: "Kitchen" },
            { to: "/admin", label: "Admin" },
          ].map((link, idx) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => {
                return "relative px-3 py-2 rounded-lg transition-all duration-300 " + 
                (isActive 
                  ? "text-[var(--accent)] font-semibold" 
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]");
              }}
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-[var(--accent-soft)] -z-10"
                      layoutId="navbar-highlight"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

