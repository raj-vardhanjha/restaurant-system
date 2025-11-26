import { useEffect, useState } from "react";
import PageTransition from "../../components/layout/PageTransition";
import GlassPanel from "../../components/layout/GlassPanel";
import Button from "../../components/ui/Button";
import Spinner from "../../components/ui/Spinner";
import { checkAvailability, createBooking } from "../../api/bookingApi";
import { motion } from "framer-motion";

const formVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const inputVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export default function Booking() {
  const [date, setDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [timeSlot, setTimeSlot] = useState("19:00-21:00");
  const [guests, setGuests] = useState(2);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [availableTables, setAvailableTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState("");

  const fetchAvailability = async () => {
    setLoading(true);
    setMessage("");
    try {
      const data = await checkAvailability({ date, timeSlot, guests: Number(guests) });
      setAvailableTables(data);
      if (!data.length) {
        setMessage("No tables available for this slot. Try another time.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to check availability.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailability();
  }, [date, timeSlot, guests]);

  const handleBooking = async () => {
    if (!customerName || !selectedTable) {
      setMessage("Please fill your name and select a table.");
      return;
    }
    setCreating(true);
    setMessage("");
    try {
      const booking = await createBooking({
        customerName,
        phone,
        date,
        timeSlot,
        guests: Number(guests),
        tableId: selectedTable,
      });
      setMessage(
        `Booking confirmed for ${booking.customerName} at table ${booking.table.tableNumber} 🎉`
      );
      setCustomerName("");
      setPhone("");
      setSelectedTable(null);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Failed to create booking.");
    } finally {
      setCreating(false);
    }
  };

  const timeSlots = [
    { value: "18:00-20:00", label: "6:00 PM - 8:00 PM" },
    { value: "19:00-21:00", label: "7:00 PM - 9:00 PM" },
    { value: "20:00-22:00", label: "8:00 PM - 10:00 PM" },
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Image Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative h-64 md:h-72 rounded-2xl overflow-hidden group"
        >
          <img
            src="https://images.unsplash.com/photo-1504674900967-a8d0934c7244?w=1200&h=400&fit=crop"
            alt="Restaurant dining experience"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end">
            <div className="p-8 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Reserve Your Perfect Dinner</h1>
              <p className="text-sm md:text-base text-slate-200">Book your table and experience culinary excellence</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-[3fr,2fr] gap-8">
        <GlassPanel className="p-8 space-y-6" hoverable={true}>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
              Book Your Table
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              Reserve your perfect dining experience
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm"
            variants={formVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { label: "Name", type: "text", value: customerName, setValue: setCustomerName, placeholder: "Your full name" },
              { label: "Phone", type: "tel", value: phone, setValue: setPhone, placeholder: "Optional" },
              { label: "Date", type: "date", value: date, setValue: setDate },
              { label: "Guests", type: "number", value: guests, setValue: setGuests, min: 1, max: 12 },
            ].map((field, idx) => (
              <motion.label key={idx} variants={inputVariants} className="space-y-2.5">
                <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                  {field.label}
                </span>
                <motion.input
                  type={field.type}
                  value={field.value}
                  onChange={(e) => field.setValue(e.target.value)}
                  {...(field.type === "number" && { min: field.min, max: field.max })}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl bg-slate-900/60 border-2 border-slate-700/50 hover:border-slate-600 focus:border-[var(--accent)] px-4 py-3 text-sm text-slate-200 outline-none focus:ring-4 focus:ring-[var(--accent-soft)] transition-all duration-200"
                  whileFocus={{ scale: 1.01 }}
                />
              </motion.label>
            ))}

            <motion.label variants={inputVariants} className="space-y-2.5 md:col-span-2">
              <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                Time Slot
              </span>
              <motion.select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl bg-slate-900/60 border-2 border-slate-700/50 hover:border-slate-600 focus:border-[var(--accent)] px-4 py-3 text-sm text-slate-200 outline-none focus:ring-4 focus:ring-[var(--accent-soft)] transition-all duration-200"
                whileFocus={{ scale: 1.01 }}
              >
                {timeSlots.map((slot) => (
                  <option key={slot.value} value={slot.value}>
                    {slot.label}
                  </option>
                ))}
              </motion.select>
            </motion.label>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-4 text-xs text-[var(--text-muted)] bg-[var(--accent-soft)] px-4 py-3 rounded-xl border border-[var(--accent)]/20"
          >
            ✓ We automatically prevent double bookings for the same table and time slot.
          </motion.div>
        </GlassPanel>

        <div className="space-y-4">
          <GlassPanel className="p-6 space-y-4" hoverable={true}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between"
            >
              <h3 className="text-lg font-semibold">Available Tables</h3>
              {loading && <Spinner />}
            </motion.div>

            {availableTables.length === 0 && !loading && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm text-[var(--text-muted)] py-4 text-center"
              >
                No tables available for this configuration.
              </motion.p>
            )}

            <motion.div
              className="grid grid-cols-2 gap-3"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
              initial="hidden"
              animate="visible"
            >
              {availableTables.map((t, idx) => (
                <motion.button
                  key={t._id}
                  variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
                  onClick={() => setSelectedTable(t._id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={
                    "rounded-xl border-2 px-4 py-3 text-left transition-all " +
                    (selectedTable === t._id
                      ? "border-[var(--accent)] bg-[var(--accent-lighter)] shadow-lg shadow-orange-500/20"
                      : "border-slate-700/50 bg-slate-900/40 hover:border-slate-600 hover:bg-slate-900/60")
                  }
                >
                  <div className="font-semibold text-sm">Table {t.tableNumber}</div>
                  <div className="text-[0.75rem] text-[var(--text-muted)] mt-1">
                    👥 {t.capacity} seats • {t.location}
                  </div>
                </motion.button>
              ))}
            </motion.div>

            <Button
              onClick={handleBooking}
              disabled={creating || !selectedTable}
              className="w-full mt-4"
            >
              {creating ? <Spinner /> : "✓ Confirm Booking"}
            </Button>

            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-sm p-3 rounded-xl ${
                  message.includes("Failed")
                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                    : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                }`}
              >
                {message}
              </motion.div>
            )}
          </GlassPanel>
        </div>
      </div>
      </div>
    </PageTransition>
  );
}
