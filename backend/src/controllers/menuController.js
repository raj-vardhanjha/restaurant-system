import { MenuItem } from "../models/MenuItem.js";

export const getMenu = async (req, res, next) => {
  try {
    const menu = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(menu);
  } catch (err) {
    next(err);
  }
};

export const createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};
