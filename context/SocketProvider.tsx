"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { socket } from "@/lib/socket";
import { useAuthStore } from "@/store/authStore";

type SocketContextType = {
  isConnected: boolean;
};

const SocketContext = createContext<SocketContextType>({
  isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const user = useAuthStore((state) => state.user);

  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    socket.connect();
    const onConnect = () => {
      console.log("Socket connected:", socket.id);
      setIsConnected(true);
      socket.emit("join", user.id);
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    socket.on("connect_error", (err) => {
      console.log("Socket error:", err.message);
    });

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error");
      socket.disconnect();
    };
  }, [user?.id]);

  return (
    <SocketContext.Provider value={{ isConnected }}>
      {children}
    </SocketContext.Provider>
  );
};
