import api from "./axiosClient";

export const checkAvailability = (payload) =>
  api.post("/bookings/availability", payload).then((res) => res.data);

export const createBooking = (payload) =>
  api.post("/bookings", payload).then((res) => res.data);

export const getBookings = (params) =>
  api.get("/bookings", { params }).then((res) => res.data);
