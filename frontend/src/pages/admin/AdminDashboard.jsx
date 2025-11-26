import { useEffect, useState } from "react";
import PageTransition from "../../components/layout/PageTransition";
import GlassPanel from "../../components/layout/GlassPanel";
import Spinner from "../../components/ui/Spinner";
import FoodGallery from "../../components/ui/FoodGallery";
import { getTables } from "../../api/tableApi";
import { getBookings } from "../../api/bookingApi";
import { getMenu } from "../../api/menuApi";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [tables, setTables] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [t, b, m] = await Promise.all([
        getTables(),
        getBookings({}),
        getMenu(),
      ]);
      setTables(t);
      setBookings(b);
      setMenu(m);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const StatCard = ({ label, count, icon, color, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
    >
      <GlassPanel className="p-6 md:p-8 space-y-4 h-full" hoverable={true}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[var(--text-muted)] text-sm font-semibold uppercase tracking-wide">
              {label}
            </p>
            <motion.h3
              className={`text-4xl md:text-5xl font-bold mt-2 bg-gradient-to-r ${color} bg-clip-text text-transparent`}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {count}
            </motion.h3>
          </div>
          <motion.div
            className="text-5xl"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {icon}
          </motion.div>
        </div>
        <motion.div
          className={`h-1 rounded-full bg-gradient-to-r ${color}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: delay + 0.2 }}
          style={{ originX: 0 }}
        />
      </GlassPanel>
    </motion.div>
  );

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
                Admin Dashboard
              </h2>
              <p className="text-[var(--text-muted)] text-sm mt-2">
                Restaurant overview and management
              </p>
            </div>
            {loading && <Spinner />}
          </div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        >
          <StatCard
            label="Total Tables"
            count={tables.length}
            icon="🪑"
            color="from-blue-500 to-blue-600"
            delay={0}
          />
          <StatCard
            label="Total Bookings"
            count={bookings.length}
            icon="📅"
            color="from-amber-500 to-amber-600"
            delay={0.1}
          />
          <StatCard
            label="Menu Items"
            count={menu.length}
            icon="🍽️"
            color="from-emerald-500 to-emerald-600"
            delay={0.2}
          />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <GlassPanel className="p-6 md:p-8 space-y-4" hoverable={true}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
              Table Distribution
            </h3>
            <div className="space-y-3">
              {tables.slice(0, 5).map((table, idx) => (
                <motion.div
                  key={table._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className="flex items-center justify-between p-3 bg-slate-900/40 rounded-lg border border-slate-700/40 hover:border-slate-600/60 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">Table {table.tableNumber}</p>
                    <p className="text-[0.75rem] text-[var(--text-muted)]">
                      {table.location} • {table.capacity} seats
                    </p>
                  </div>
                  <motion.div
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Available
                  </motion.div>
                </motion.div>
              ))}
              {tables.length > 5 && (
                <p className="text-sm text-[var(--text-muted)] text-center py-2">
                  +{tables.length - 5} more tables
                </p>
              )}
            </div>
          </GlassPanel>

          <GlassPanel className="p-6 md:p-8 space-y-4" hoverable={true}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
              Recent Bookings
            </h3>
            <div className="space-y-3">
              {bookings.slice(0, 5).map((booking, idx) => (
                <motion.div
                  key={booking._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className="flex items-center justify-between p-3 bg-slate-900/40 rounded-lg border border-slate-700/40 hover:border-slate-600/60 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">{booking.customerName}</p>
                    <p className="text-[0.75rem] text-[var(--text-muted)]">
                      Table {booking.table.tableNumber} • {booking.guests} guests
                    </p>
                  </div>
                  <motion.div
                    className="text-right"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <p className="text-[var(--accent)] font-semibold text-sm">
                      {booking.timeSlot}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
              {bookings.length > 5 && (
                <p className="text-sm text-[var(--text-muted)] text-center py-2">
                  +{bookings.length - 5} more bookings
                </p>
              )}
            </div>
          </GlassPanel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <GlassPanel className="p-6 md:p-8 space-y-4" hoverable={true}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
              Menu Overview
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {menu.map((item, idx) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + idx * 0.03 }}
                  whileHover={{ scale: 1.05 }}
                  className="p-3 bg-slate-900/40 rounded-lg border border-slate-700/40 hover:border-[var(--accent)]/40 transition-colors text-center"
                >
                  <p className="font-semibold text-sm truncate">{item.name}</p>
                  <p className="text-[var(--accent)] font-bold text-sm mt-1">
                    ₹{item.price}
                  </p>
                  <p className="text-[0.7rem] text-[var(--text-muted)] mt-1">
                    {item.category}
                  </p>
                </motion.div>
              ))}
            </div>
            {menu.length > 6 && (
              <p className="text-sm text-[var(--text-muted)] text-center pt-2">
                Showing 6 of {menu.length} items
              </p>
            )}
          </GlassPanel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassPanel className="p-6 md:p-8 space-y-4" hoverable={true}>
            <h3 className="text-lg font-bold text-slate-100">Featured Food Gallery</h3>
            <FoodGallery />
          </GlassPanel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border border-blue-500/20 rounded-2xl p-6 text-center"
        >
          <p className="text-[var(--text-muted)] text-sm">
            💡 This is a lightweight admin dashboard. You can extend it with full CRUD operations for tables, menu items, and bookings.
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
}
