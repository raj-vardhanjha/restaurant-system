import mongoose from "mongoose";

const tableSchema = new mongoose.Schema(
  {
    tableNumber: { type: Number, required: true, unique: true },
    capacity: { type: Number, required: true },
    location: { type: String, default: "Indoor" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Table = mongoose.model("Table", tableSchema);
