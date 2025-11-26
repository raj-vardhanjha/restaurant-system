import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    phone: String,
    date: { type: String, required: true }, // 'YYYY-MM-DD'
    timeSlot: { type: String, required: true }, // '19:00-21:00'
    guests: { type: Number, required: true },
    table: { type: mongoose.Schema.Types.ObjectId, ref: "Table", required: true },
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"],
      default: "CONFIRMED",
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model("Booking", bookingSchema);
