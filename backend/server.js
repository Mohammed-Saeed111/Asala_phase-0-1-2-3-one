import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  const server = http.createServer(app);

  // ===== Socket.io للرسائل اللحظية =====
  const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || "*", methods: ["GET", "POST"] },
  });

  io.on("connection", (socket) => {
    // الانضمام لغرفة محادثة معينة
    socket.on("join", (conversationId) => socket.join(`convo:${conversationId}`));
    socket.on("leave", (conversationId) => socket.leave(`convo:${conversationId}`));
    // بث رسالة جديدة لكل المشتركين في الغرفة
    socket.on("message", (payload) => {
      if (payload?.conversationId) io.to(`convo:${payload.conversationId}`).emit("message", payload);
    });
    // مؤشر الكتابة
    socket.on("typing", (payload) => {
      if (payload?.conversationId) socket.to(`convo:${payload.conversationId}`).emit("typing", payload);
    });
  });

  // إتاحة io للـ controllers عبر req.app.get("io")
  app.set("io", io);

  server.listen(PORT, () => console.log(`🚀 Asala Hub API + Socket.io on http://localhost:${PORT}`));
});
