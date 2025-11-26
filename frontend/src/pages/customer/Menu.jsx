import { useEffect, useState } from "react";
import PageTransition from "../../components/layout/PageTransition";
import GlassPanel from "../../components/layout/GlassPanel";
import Button from "../../components/ui/Button";
import Spinner from "../../components/ui/Spinner";
import { getMenu } from "../../api/menuApi";
import { createOrder } from "../../api/orderApi";
import { motion, AnimatePresence } from "framer-motion";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const data = await getMenu();
        setMenu(data);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load menu.");
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const addToCart = (item) => {
    setCart((prev) => ({
      ...prev,
      [item._id]: { item, qty: (prev[item._id]?.qty || 0) + 1 },
    }));
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (!copy[id]) return prev;
      if (copy[id].qty <= 1) {
        delete copy[id];
      } else {
        copy[id].qty -= 1;
      }
      return copy;
    });
  };

  const total = Object.values(cart).reduce(
    (sum, c) => sum + c.item.price * c.qty,
    0
  );

  const handlePlaceOrder = async () => {
    if (!Object.keys(cart).length) {
      setMessage("Add some items to your order.");
      return;
    }
    setPlacing(true);
    setMessage("");
    try {
      const payload = {
        type: "DINE_IN",
        items: Object.values(cart).map((c) => ({
          menuItemId: c.item._id,
          quantity: c.qty,
        })),
      };
      const order = await createOrder(payload);
      setCart({});
      setMessage(`Order placed! Your code is ${order.orderCode}.`);
    } catch (err) {
      console.error(err);
      setMessage("Failed to place order.");
    } finally {
      setPlacing(false);
    }
  };

  const categories = Array.from(new Set(menu.map((m) => m.category)));

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Image Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative h-56 md:h-64 rounded-2xl overflow-hidden group"
        >
          <img
            src="https://images.unsplash.com/photo-1579954614171-828bcb93b594?w=1200&h=400&fit=crop"
            alt="Restaurant menu showcase"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end">
            <div className="p-8 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Explore Our Menu</h1>
              <p className="text-sm md:text-base text-slate-200">Discover culinary delights crafted with passion</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-[3fr,2fr] gap-8">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-between"
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
                Menu & Order
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                {menu.length} delicious items available
              </p>
            </div>
            {loading && <Spinner />}
          </motion.div>

          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold bg-gradient-to-r from-[var(--accent)] to-orange-400 bg-clip-text text-transparent">
                  {cat}
                </h3>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-[var(--accent)]/40 to-transparent" />
              </div>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
                }}
                initial="hidden"
                animate="visible"
              >
                {menu
                  .filter((m) => m.category === cat)
                  .map((item) => (
                    <motion.div
                      key={item._id}
                      variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
                      whileHover={{ y: -4 }}
                    >
                      <GlassPanel
                        className="p-4 flex flex-col gap-3 h-full hover:shadow-xl transition-shadow"
                        hoverable={true}
                      >
                        {/* Food Image */}
                        <div className="w-full h-40 rounded-lg overflow-hidden bg-slate-900/40 flex items-center justify-center relative group">
                          <img
                            src={`https://images.unsplash.com/photo-${
                              item.category === "Appetizers" ? "1546069901-ba9599a7e63c?w=300&h=250&fit=crop" :
                              item.category === "Main Course" ? "1546069901-ba9599a7e63c?w=300&h=250&fit=crop" :
                              item.category === "Desserts" ? "1663134749888-dae71eebf2fb?w=300&h=250&fit=crop" :
                              "1546069901-ba9599a7e63c?w=300&h=250&fit=crop"
                            }`}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = "https://via.placeholder.com/300x250?text=" + encodeURIComponent(item.name);
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-slate-100">
                                {item.name}
                              </h4>
                              <p className="text-[0.75rem] text-[var(--text-muted)] line-clamp-2 mt-1">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-lg font-bold text-[var(--accent)]">
                            ₹{item.price}
                          </div>
                          <motion.div
                            className="flex items-center gap-2 bg-slate-900/50 rounded-full px-1 py-1"
                            whileHover={{ scale: 1.05 }}
                          >
                            <motion.button
                              onClick={() => removeFromCart(item._id)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="h-7 w-7 rounded-full border border-slate-600 flex items-center justify-center hover:bg-slate-800/50 transition-colors text-sm"
                            >
                              −
                            </motion.button>
                            <span className="text-sm font-semibold w-6 text-center">
                              {cart[item._id]?.qty || 0}
                            </span>
                            <motion.button
                              onClick={() => addToCart(item)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="h-7 w-7 rounded-full border border-slate-600 flex items-center justify-center hover:bg-slate-800/50 transition-colors text-sm"
                            >
                              +
                            </motion.button>
                          </motion.div>
                        </div>
                      </GlassPanel>
                    </motion.div>
                  ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-fit sticky top-24"
        >
        >
          <GlassPanel className="p-6 space-y-4" hoverable={true}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent">
              Your Order
            </h3>

            <div className="h-64 overflow-y-auto space-y-2">
              <AnimatePresence>
                {Object.keys(cart).length === 0 ? (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm text-[var(--text-muted)] text-center py-8"
                  >
                    Your cart is empty
                  </motion.p>
                ) : (
                  Object.values(cart).map((c) => (
                    <motion.div
                      key={c.item._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-slate-700/40"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-sm">{c.item.name}</div>
                        <div className="text-[0.75rem] text-[var(--text-muted)]">
                          Qty {c.qty} × ₹{c.item.price}
                        </div>
                      </div>
                      <div className="font-bold text-[var(--accent)]">
                        ₹{c.item.price * c.qty}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            <motion.div className="border-t border-slate-700/50 pt-4 space-y-3">
              <div className="flex items-center justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-2xl bg-gradient-to-r from-[var(--accent)] to-orange-400 bg-clip-text text-transparent">
                  ₹{total}
                </span>
              </div>

              <Button
                className="w-full"
                onClick={handlePlaceOrder}
                disabled={placing || Object.keys(cart).length === 0}
              >
                {placing ? (
                  <>
                    <Spinner />
                    <span className="ml-2">Placing...</span>
                  </>
                ) : (
                  "🛒 Place Order"
                )}
              </Button>

              <AnimatePresence>
                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-sm p-3 rounded-lg text-center font-semibold ${
                      message.includes("Failed")
                        ? "bg-red-500/10 text-red-400 border border-red-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    }`}
                  >
                    {message}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </GlassPanel>
        </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
