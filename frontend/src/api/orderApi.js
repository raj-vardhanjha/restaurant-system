import api from "./axiosClient";

export const createOrder = (payload) =>
  api.post("/orders", payload).then((res) => res.data);

export const getOrders = (params) =>
  api.get("/orders", { params }).then((res) => res.data);

export const updateOrderStatus = (id, status) =>
  api.patch(`/orders/${id}/status`, { status }).then((res) => res.data);
