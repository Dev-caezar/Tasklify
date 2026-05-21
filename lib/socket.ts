import { io } from "socket.io-client";

export const socket = io("https://task-tracker-backend-1-v63c.onrender.com", {
  autoConnect: false,
});
