import { Router } from "express";
import {
  getBookings,
  checkAvailability,
  createBooking,
} from "../controllers/bookingController.js";

const router = Router();

router.get("/", getBookings);
router.post("/availability", checkAvailability);
router.post("/", createBooking);

export default router;
