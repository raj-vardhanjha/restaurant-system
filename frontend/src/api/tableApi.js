import api from "./axiosClient";

export const getTables = () => api.get("/tables").then((res) => res.data);
