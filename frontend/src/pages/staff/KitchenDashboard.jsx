import { useEffect, useState } from "react";
import PageTransition from "../../components/layout/PageTransition";
import GlassPanel from "../../components/layout/GlassPanel";
import Button from "../../components/ui/Button";
import Spinner from "../../components/ui/Spinner";
import { getOrders, updateOrderStatus } from "../../api/orderApi";
import { io } from "socket.io-client";
import { motion, AnimatePresence } from "framer-motion";

const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000");

const statusConfig = {
  PLACED: { label: "New Orders", color: "from-blue-500/20 to-blue-600/10", borderColor: "border-blue-500/40", badgeColor: "bg-blue-500/30" },
  PREPARING: { label: "Preparing", color: "from-amber-500/20 to-amber-600/10", borderColor: "border-amber-500/40", badgeColor: "bg-amber-500/30" },
  READY: { label: "Ready", color: "from-emerald-500/20 to-emerald-600/10", borderColor: "border-emerald-500/40", badgeColor: "bg-emerald-500/30" },
};

export default function KitchenDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ placed: 0, preparing: 0, ready: 0 });

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await getOrders();
      setOrders(data);
      updateStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (orderData) => {
    setStats({
      placed: orderData.filter((o) => o.status === "PLACED").length,
      preparing: orderData.filter((o) => o.status === "PREPARING").length,
      ready: orderData.filter((o) => o.status === "READY").length,
    });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    socket.on("order:new", (order) => {
      setOrders((prev) => [order, ...prev]);
      updateStats([order, ...orders]);
    });
    socket.on("kitchen:order:update", (order) => {
      setOrders((prev) =>
        prev.map((o) => (o._id === order._id ? order : o))
      );
    });
    return () => {
      socket.off("order:new");
      socket.off("kitchen:order:update");
    };
  }, [orders]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status } : o))
      );
      updateStats(
        orders.map((o) => (o._id === id ? { ...o, status } : o))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const statusColumns = [
    { key: "PLACED", label: "New Orders" },
    { key: "PREPARING", label: "Preparing" },
    { key: "READY", label: "Ready for Pickup" },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative h-56 rounded-2xl overflow-hidden group"
        >
          <img
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=400&fit=crop"
            alt="Professional kitchen"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
            <div className="p-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Kitchen Dashboard</h2>
              <p className="text-sm md:text-base text-slate-200">Real-time order management system</p>
            </div>
          </div>
        </motion.div>

        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={fetchOrders} disabled={loading}>
            {loading ? <Spinner /> : "🔄 Refresh"}
          </Button>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        >
          {[
            { label: "New Orders", count: stats.placed, icon: "📋", color: "from-blue-500" },
            { label: "Preparing", count: stats.preparing, icon: "👨‍🍳", color: "from-amber-500" },
            { label: "Ready", count: stats.ready, icon: "✅", color: "from-emerald-500" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassPanel className="p-6 space-y-3" hoverable={true}>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)] text-sm font-semibold">
                    {stat.label}
                  </span>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <motion.div
                  className={`text-4xl font-bold bg-gradient-to-r ${stat.color} to-orange-400 bg-clip-text text-transparent`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {stat.count}
                </motion.div>
              </GlassPanel>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {statusColumns.map((col, colIdx) => (
            <motion.div
              key={col.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: colIdx * 0.15 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold tracking-tight">
                  {col.label}
                </h3>
                <motion.span
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-slate-700 to-slate-800 text-slate-300"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: colIdx * 0.3 }}
                >
                  {orders.filter((o) => o.status === col.key).length}
                </motion.span>
              </div>

              <div className="space-y-3 max-h-[calc(100vh-400px)] overflow-y-auto pr-2">
                <AnimatePresence>
                  {orders
                    .filter((o) => o.status === col.key)
                    .map((order, idx) => (
                      <motion.div
                        key={order._id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ y: -2 }}
                      >
                        <GlassPanel
                          className={`p-4 space-y-3 border-2 border-l-4 ${statusConfig[col.key].borderColor} ${statusConfig[col.key].color} bg-gradient-to-br`}
                          hoverable={false}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <motion.span
                                className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2 ${statusConfig[col.key].badgeColor}`}
                                animate={{ scale: [1, 1.02, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                {order.orderCode}
                              </motion.span>
                            </div>
                            <span className="text-[0.7rem] text-[var(--text-muted)] font-semibold">
                              {order.table ? `🪑 Table ${order.table.tableNumber}` : "📦 Takeaway"}
                            </span>
                          </div>

                          <div className="space-y-2 bg-slate-900/40 rounded-lg p-3 border border-slate-700/30">
                            {order.items.map((it, itemIdx) => (
                              <motion.div
                                key={itemIdx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: itemIdx * 0.05 }}
                                className="flex justify-between items-center text-sm"
                              >
                                <div className="flex-1">
                                  <span className="font-semibold">{it.name}</span>
                                  <span className="text-[var(--text-muted)] text-[0.75rem] ml-2">
                                    × {it.quantity}
                                  </span>
                                </div>
                                <span className="text-[var(--accent)] font-semibold">
                                  ₹{it.price * it.quantity}
                                </span>
                              </motion.div>
                            ))}
                          </div>

                          <div className="flex gap-2 flex-wrap">
                            {order.status === "PLACED" && (
                              <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
                                <Button
                                  className="w-full text-sm py-2"
                                  onClick={() => handleStatusChange(order._id, "PREPARING")}
                                >
                                  Start Cooking
                                </Button>
                              </motion.div>
                            )}
                            {order.status === "PREPARING" && (
                              <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
                                <Button
                                  className="w-full text-sm py-2"
                                  onClick={() => handleStatusChange(order._id, "READY")}
                                >
                                  Ready
                                </Button>
                              </motion.div>
                            )}
                            {order.status === "READY" && (
                              <motion.div whileTap={{ scale: 0.95 }} className="flex-1">
                                <Button
                                  className="w-full text-sm py-2"
                                  onClick={() => handleStatusChange(order._id, "SERVED")}
                                >
                                  Served
                                </Button>
                              </motion.div>
                            )}
                          </div>
                        </GlassPanel>
                      </motion.div>
                    ))}
                </AnimatePresence>

                {!loading && orders.filter((o) => o.status === col.key).length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 text-[var(--text-muted)] text-sm"
                  >
                    <div className="text-3xl mb-2">✨</div>
                    <p>All caught up!</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
