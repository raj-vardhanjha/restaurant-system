import PageTransition from "../../components/layout/PageTransition";
import GlassPanel from "../../components/layout/GlassPanel";
import { motion } from "framer-motion";

export default function OrderTracking() {
  const steps = [
    { status: "PLACED", label: "Order Placed", icon: "📋", color: "from-blue-500 to-blue-600" },
    { status: "PREPARING", label: "Preparing", icon: "👨‍🍳", color: "from-amber-500 to-amber-600" },
    { status: "READY", label: "Ready", icon: "✅", color: "from-emerald-500 to-emerald-600" },
    { status: "SERVED", label: "Served", icon: "🍽️", color: "from-purple-500 to-purple-600" },
  ];

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
            Order Tracking
          </h2>
          <p className="text-[var(--text-muted)] text-sm mt-2">
            Real-time order status updates and live kitchen dashboard
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <GlassPanel className="p-8 md:p-10" hoverable={true}>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-slate-100">Order Status Timeline</h3>
                <p className="text-sm text-[var(--text-muted)] mb-8">
                  Track your order from placement to delivery
                </p>
              </div>

              <div className="relative">
                {/* Timeline Line */}
                <motion.div
                  className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-amber-500 to-emerald-500"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  style={{ originY: 0 }}
                />

                {/* Timeline Steps */}
                <div className="space-y-8">
                  {steps.map((step, idx) => (
                    <motion.div
                      key={step.status}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                      className="flex gap-6 items-start relative"
                    >
                      {/* Dot */}
                      <motion.div
                        className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white bg-gradient-to-br ${step.color} shadow-lg ring-4 ring-slate-900 flex-shrink-0`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                      >
                        {step.icon}
                      </motion.div>

                      {/* Content */}
                      <motion.div
                        className="flex-1 pt-2"
                        whileHover={{ x: 4 }}
                      >
                        <h4 className="font-semibold text-lg text-slate-100 mb-1">
                          {step.label}
                        </h4>
                        <p className="text-sm text-[var(--text-muted)]">
                          {step.status === "PLACED" && "Your order has been received by the kitchen"}
                          {step.status === "PREPARING" && "Our chefs are preparing your delicious meal"}
                          {step.status === "READY" && "Your order is ready and waiting for you"}
                          {step.status === "SERVED" && "Enjoy your meal! Thank you for dining with us"}
                        </p>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </GlassPanel>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <GlassPanel className="p-6 space-y-4" hoverable={true}>
            <h3 className="text-lg font-bold text-slate-100">📱 How to Track</h3>
            <ul className="space-y-3 text-sm text-[var(--text-muted)]">
              <li className="flex gap-3">
                <span className="text-[var(--accent)] font-bold">1.</span>
                <span>Place your order through our Menu page</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[var(--accent)] font-bold">2.</span>
                <span>Receive your unique order code immediately</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[var(--accent)] font-bold">3.</span>
                <span>Monitor the kitchen dashboard for real-time updates</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[var(--accent)] font-bold">4.</span>
                <span>Get notified when your order is ready</span>
              </li>
            </ul>
          </GlassPanel>

          <GlassPanel className="p-6 space-y-4" hoverable={true}>
            <h3 className="text-lg font-bold text-slate-100">⚡ Features</h3>
            <ul className="space-y-3 text-sm text-[var(--text-muted)]">
              <li className="flex gap-3 items-start">
                <span className="text-emerald-400 text-lg">✓</span>
                <span>Live socket.io updates for real-time status</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-emerald-400 text-lg">✓</span>
                <span>Visible kitchen dashboard for transparency</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-emerald-400 text-lg">✓</span>
                <span>Order codes for easy identification</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-emerald-400 text-lg">✓</span>
                <span>Accurate preparation time estimates</span>
              </li>
            </ul>
          </GlassPanel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-amber-500/20 rounded-2xl p-6 md:p-8"
        >
          <div className="flex gap-4 items-start">
            <span className="text-3xl">💡</span>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2">Pro Tip</h4>
              <p className="text-sm text-[var(--text-muted)]">
                For simplicity in this version, you can track your order via the staff kitchen dashboard using your order code. Extend this page to subscribe to live Socket.io updates using your order ID for personalized real-time tracking on your device.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center py-6"
        >
          <p className="text-[var(--text-muted)] text-sm">
            Average preparation time: <span className="text-[var(--accent)] font-semibold">15-20 minutes</span>
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
}
