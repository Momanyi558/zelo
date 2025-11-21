import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5174",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// === ROUTES ===
app.use("/api/auth", authRoutes);

// === MONGO ===
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error", err));

// === SOCKET SYSTEM ===
const onlineUsers = new Map();

io.on("connection", (socket) => {

  socket.on("joinRoom", ({ username }) => {
    onlineUsers.set(socket.id, username);
    io.emit("chatMessage", { user: "ZeloBot", message: `${username} joined.` });
  });

  socket.on("chatMessage", ({ message }) => {
    const username = onlineUsers.get(socket.id) || "Anonymous";
    io.emit("chatMessage", { user: username, message });
  });

  socket.on("disconnect", () => {
    const username = onlineUsers.get(socket.id);
    if (username) {
      io.emit("chatMessage", { user: "ZeloBot", message: `${username} left.` });
      onlineUsers.delete(socket.id);
    }
  });

});

server.listen(5000, () => console.log("Server running on 5000"));




