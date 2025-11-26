import { Router } from "express";
import authRoutes from "./authRoutes.js";
import tableRoutes from "./tableRoutes.js";
import bookingRoutes from "./bookingRoutes.js";
import menuRoutes from "./menuRoutes.js";
import orderRoutes from "./orderRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/tables", tableRoutes);
router.use("/bookings", bookingRoutes);
router.use("/menu", menuRoutes);
router.use("/orders", orderRoutes);

export default router;
