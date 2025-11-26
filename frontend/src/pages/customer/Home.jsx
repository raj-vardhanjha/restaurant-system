import PageTransition from "../../components/layout/PageTransition";
import GlassPanel from "../../components/layout/GlassPanel";
import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export default function Home() {
  const features = [
    { label: "Live", value: "Kitchen dashboard" },
    { label: "Smart", value: "Double booking checks" },
    { label: "Ready", value: "For mobile & desktop" },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <section className="grid md:grid-cols-[3fr,2fr] gap-8 items-center">
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-clip-text text-transparent">
                  Effortless table
                </span>
                <br />
                <span className="bg-gradient-to-r from-[var(--accent)] via-orange-400 to-[var(--accent)] bg-clip-text text-transparent">
                  bookings
                </span>
                <br />
                <span className="bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-clip-text text-transparent">
                  and smooth
                </span>
                <br />
                <span className="bg-gradient-to-r from-[var(--accent)] via-orange-400 to-[var(--accent)] bg-clip-text text-transparent">
                  kitchen workflows
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-[var(--text-muted)] max-w-xl leading-relaxed"
            >
              Let guests book tables and order from their phones, while your
              kitchen receives live orders and updates status in real time. All
              in one beautiful, intuitive system.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link to="/booking">
                <Button className="px-8 py-3 text-base">
                  📅 Book a Table
                </Button>
              </Link>
              <Link to="/menu">
                <Button variant="ghost" className="px-8 py-3 text-base">
                  🍽️ Browse Menu & Order
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-4"
          >
            <motion.div
              className="relative h-56 rounded-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1504674900967-a8d0934c7244?w=600&h=400&fit=crop"
                alt="Delicious food presentation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
            <GlassPanel className="p-6 md:p-8 space-y-5" hoverable={true} delay={0.4}>
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                <span className="text-sm font-semibold text-emerald-400">Live Dashboard</span>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Next booking", value: "Tonight · 7:30 PM", color: "text-[var(--accent)]" },
                  { label: "Active orders", value: "4 in progress", color: "text-emerald-400" },
                  { label: "Avg. prep time", value: "18 mins", color: "text-blue-400" },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + idx * 0.1 }}
                    className="flex justify-between items-center pb-4 border-b border-slate-700/50 last:border-0 last:pb-0"
                  >
                    <span className="text-sm text-[var(--text-muted)]">{stat.label}</span>
                    <span className={`font-semibold text-sm ${stat.color}`}>{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </GlassPanel>
            </motion.div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="group cursor-default"
            >
              <GlassPanel
                className="p-6 h-full space-y-3"
                delay={0.7 + idx * 0.1}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-[var(--accent)] to-orange-400 bg-clip-text text-transparent">
                      {feature.label}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)]">
                      {feature.value}
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-3xl"
                  >
                    {idx === 0 && "⚡"}
                    {idx === 1 && "🔒"}
                    {idx === 2 && "📱"}
                  </motion.div>
                </div>
                <motion.div
                  className="h-1 bg-gradient-to-r from-[var(--accent)] to-transparent rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 + idx * 0.1 }}
                  style={{ originX: 0 }}
                />
              </GlassPanel>
            </motion.div>
          ))}
        </motion.section>
      </div>
    </PageTransition>
  );
}
