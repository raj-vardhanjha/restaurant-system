import { Order } from "../models/Order.js";
import { MenuItem } from "../models/MenuItem.js";
import { generateOrderCode } from "../utils/generateOrderCode.js";

let ioInstance = null;
export const attachIO = (io) => {
  ioInstance = io;
};

const emitOrderEvents = (event, order) => {
  if (!ioInstance) return;
  if (event === "new") {
    ioInstance.emit("order:new", order);
  } else {
    ioInstance.emit("kitchen:order:update", order);
  }
  ioInstance.to(`order-${order._id}`).emit("order:update", order);
};

export const getOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = {};
    if (status) query.status = status;
    const orders = await Order.find(query)
      .populate("table")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const { customerName, phone, tableId, type, items } = req.body;

    const menuIds = items.map((i) => i.menuItemId);
    const menuItems = await MenuItem.find({ _id: { $in: menuIds } });

    const normalizedItems = items.map((i) => {
      const mi = menuItems.find((m) => m._id.toString() === i.menuItemId);
      if (!mi) return null;
      return {
        menuItem: mi._id,
        name: mi.name,
        price: mi.price,
        quantity: i.quantity || 1,
        notes: i.notes || "",
      };
    }).filter(Boolean);

    const order = await Order.create({
      orderCode: generateOrderCode(),
      table: tableId || null,
      type: type || "DINE_IN",
      customerName,
      phone,
      items: normalizedItems,
    });

    const populated = await Order.findById(order._id).populate("table");

    emitOrderEvents("new", populated);

    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("table");

    if (!order) return res.status(404).json({ message: "Order not found" });

    emitOrderEvents("update", order);

    res.json(order);
  } catch (err) {
    next(err);
  }
};
