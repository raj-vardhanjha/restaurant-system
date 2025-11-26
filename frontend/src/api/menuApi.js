import api from "./axiosClient";

export const getMenu = () => api.get("/menu").then((res) => res.data);
