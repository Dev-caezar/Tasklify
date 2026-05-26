import { useEffect } from "react";
import { socket } from "@/lib/socket";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  NotificationResponse,
  UseNotificationProps,
} from "@/types/notification";

import { notificationService } from "@/services/notification";

export const useNotification = ({
  userId,
  onTaskCreated,
  overdueTasks,
  upcomingTasks,
}: UseNotificationProps) => {
  useEffect(() => {
    if (!userId) return;

    const onConnect = () => {
      console.log("Socket connected:", socket.id);
      socket.emit("join", userId);
    };

    socket.on("connect", onConnect);
    socket.on("task:created", onTaskCreated);
    socket.on("task:overdue", overdueTasks);
    socket.on("task:upcoming", upcomingTasks);
    socket.on("connect_error", (err) => {
      console.log("Socket error:", err.message);
    });

    return () => {
      socket.off("connect", onConnect);
      socket.off("task:created", onTaskCreated);
      socket.off("task:overdue", overdueTasks);
      socket.off("task:upcoming", upcomingTasks);
      socket.off("connect_error");
    };
  }, [userId, onTaskCreated, overdueTasks, upcomingTasks]);
};

export const useGetNotification = () => {
  return useQuery<NotificationResponse>({
    queryKey: ["notifications"],
    queryFn: () => notificationService.getAllNotification(),
  });
};

export const useMarkAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationService.markAsRead(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationService.deleteNotification(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
};

export const useDeleteAllNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => notificationService.deleteAllNotification(),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
};
