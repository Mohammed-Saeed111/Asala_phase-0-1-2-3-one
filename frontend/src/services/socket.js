import { io } from "socket.io-client";

/**
 * اتصال Socket.io المشترك للرسائل اللحظية
 */
let socket = null;

export const getSocket = () => {
  if (!socket) {
    socket = io("/", { transports: ["websocket", "polling"], autoConnect: true });
  }
  return socket;
};

export const joinConversation = (id) => getSocket().emit("join", id);
export const leaveConversation = (id) => getSocket().emit("leave", id);
export const emitMessage = (payload) => getSocket().emit("message", payload);
export const emitTyping = (payload) => getSocket().emit("typing", payload);
