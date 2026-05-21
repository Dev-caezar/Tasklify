"use client";

import React, { FC, useState, useRef, useEffect } from "react";
import {
  Bell,
  CheckCircle2,
  MessageSquare,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useGetNotification, useNotification } from "@/hooks/useNotification";
import { useAuthStore } from "@/store/authStore";
import { NotificationData } from "@/types/notification";

const Notification: FC = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const user = useAuthStore((state) => state.user);
  const { data, isLoading, isError, refetch } = useGetNotification();

  useEffect(() => {
    if (data) {
      setNotifications(data.data);
    }
  }, [data]);

  const addNotification = (data: NotificationData) => {
    setNotifications((prev) => [data, ...prev]);
  };

  useNotification({
    userId: user?.id || "",
    onTaskCreated: addNotification,
    overdueTasks: addNotification,
    upcomingTasks: addNotification,
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="relative font-ubuntu" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2.5 rounded-xl border transition-all active:scale-95 ${
          isOpen
            ? "bg-purple-50 border-purple-200 text-purple-600"
            : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700"
        }`}
        aria-label="Toggle Notifications"
      >
        <Bell size={20} />

        {notifications.length > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-4.5 h-4.5 bg-purple-600 text-white text-[10px] font-black rounded-full flex items-center justify-center px-1 animate-in zoom-in-50 border-2 border-white shadow-sm shadow-purple-200">
            {notifications.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl shadow-purple-100/50 border border-gray-100 z-50 overflow-hidden origin-top-right animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex justify-between items-center p-4 border-b border-gray-50 bg-gray-50/50">
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Notifications</h3>
              <p className="text-[11px] text-gray-400 font-medium">
                Real-time task activity
              </p>
            </div>

            {notifications.length > 0 && (
              <button
                onClick={clearAll}
                className="text-[11px] text-purple-600 hover:text-purple-700 font-bold tracking-tight hover:underline transition-all"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <Loader2
                  size={22}
                  className="text-purple-500 animate-spin mb-2"
                />
                <p className="text-xs text-gray-400 font-medium">
                  Loading notifications...
                </p>
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                <div className="p-2.5 bg-red-50 text-red-500 rounded-xl mb-2">
                  <AlertCircle size={18} />
                </div>
                <p className="text-xs font-bold text-gray-800">
                  Failed to load
                </p>
                <button
                  onClick={() => refetch()}
                  className="text-[11px] text-purple-600 font-bold mt-1 hover:underline"
                >
                  Try again
                </button>
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <div className="p-3 bg-purple-50 text-purple-400 rounded-2xl mb-2">
                  <MessageSquare size={20} />
                </div>
                <p className="text-xs font-bold text-gray-800">
                  All caught up!
                </p>
                <p className="text-[11px] text-gray-400 max-w-55 mt-0.5 leading-normal">
                  New updates regarding assigned projects will appear here.
                </p>
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className="p-4 hover:bg-purple-50/30 transition-colors flex gap-3 items-start group animate-in slide-in-from-right-3 duration-300"
                >
                  <span className="p-1.5 bg-purple-100 text-purple-600 rounded-lg shrink-0 mt-0.5">
                    <CheckCircle2 size={14} />
                  </span>

                  <div className="space-y-0.5 flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-600 wrap-break-word leading-relaxed">
                      {item.message}
                    </p>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded truncate max-w-full inline-block">
                        {item.task.title}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;
