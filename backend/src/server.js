import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { initOrderSocket } from "./sockets/orderSocket.js";
import { attachIO } from "./controllers/orderController.js";
import { seedDefaultManager } from "./controllers/authController.js";

dotenv.config();
const PORT = process.env.PORT || 5000;

connectDB().then(seedDefaultManager);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
  },
});

initOrderSocket(io);
attachIO(io);

server.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
