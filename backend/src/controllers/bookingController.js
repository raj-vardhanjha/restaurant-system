import { Booking } from "../models/Booking.js";
import { Table } from "../models/Table.js";

export const getBookings = async (req, res, next) => {
  try {
    const { date } = req.query;
    const query = {};
    if (date) query.date = date;
    const bookings = await Booking.find(query)
      .populate("table")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    next(err);
  }
};

export const checkAvailability = async (req, res, next) => {
  try {
    const { date, timeSlot, guests } = req.body;

    const tables = await Table.find({ capacity: { $gte: guests }, isActive: true });

    const booked = await Booking.find({
      date,
      timeSlot,
      status: { $in: ["PENDING", "CONFIRMED"] },
    }).select("table");

    const bookedTableIds = booked.map((b) => b.table.toString());

    const available = tables.filter(
      (t) => !bookedTableIds.includes(t._id.toString())
    );

    res.json(available);
  } catch (err) {
    next(err);
  }
};

export const createBooking = async (req, res, next) => {
  try {
    const { customerName, phone, date, timeSlot, guests, tableId } = req.body;

    const existing = await Booking.findOne({
      date,
      timeSlot,
      table: tableId,
      status: { $in: ["PENDING", "CONFIRMED"] },
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "This table is already booked for that slot." });
    }

    const booking = await Booking.create({
      customerName,
      phone,
      date,
      timeSlot,
      guests,
      table: tableId,
      status: "CONFIRMED",
    });

    const populated = await booking.populate("table");

    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};
