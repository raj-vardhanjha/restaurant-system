import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
    name: String,
    price: Number,
    quantity: { type: Number, default: 1 },
    notes: String,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderCode: { type: String, required: true, unique: true },
    table: { type: mongoose.Schema.Types.ObjectId, ref: "Table" },
    type: {
      type: String,
      enum: ["DINE_IN", "TAKEAWAY"],
      default: "DINE_IN",
    },
    customerName: String,
    phone: String,
    items: [orderItemSchema],
    status: {
      type: String,
      enum: ["PLACED", "ACCEPTED", "PREPARING", "READY", "SERVED", "CANCELLED"],
      default: "PLACED",
    },
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
