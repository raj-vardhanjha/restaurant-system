import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

let socket;

export const useOrderSocket = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!socket) {
      socket = io(SOCKET_URL, { transports: ["websocket"] });
    }

    socket.on("order:new", (order) => {
      setOrders((prev) => [order, ...prev]);
    });

    socket.on("kitchen:order:update", (order) => {
      setOrders((prev) =>
        prev.map((o) => (o._id === order._id ? order : o))
      );
    });

    return () => {
      socket.off("order:new");
      socket.off("kitchen:order:update");
    };
  }, []);

  return { orders, setOrders };
};
