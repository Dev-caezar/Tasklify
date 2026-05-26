"use client";

import React, { FC, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Bell,
  CheckCircle2,
  MessageSquare,
  Loader2,
  AlertCircle,
  Trash2,
  Check,
  Clock3,
  X,
} from "lucide-react";

import {
  useDeleteAllNotification,
  useDeleteNotification,
  useGetNotification,
  useMarkAsRead,
  useNotification,
} from "@/hooks/useNotification";

import { useAuthStore } from "@/store/authStore";
import { NotificationData } from "@/types/notification";

const Notification: FC = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const user = useAuthStore((state) => state.user);

  const { data, isLoading, isError, refetch } = useGetNotification();

  const { mutate: markAsRead, isPending: isMarking } = useMarkAsRead();

  const { mutate: deleteNotification, isPending: isDeleting } =
    useDeleteNotification();

  const { mutate: deleteAllNotification, isPending: isDeletingAll } =
    useDeleteAllNotification();

  useEffect(() => {
    setMounted(true);
  }, []);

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

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const unreadNotifications = notifications.filter((item) => !item.isRead);

  const handleMarkAsRead = (id?: string) => {
    if (!id) return;

    markAsRead(id, {
      onSuccess: () => {
        setNotifications((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  isRead: true,
                }
              : item,
          ),
        );
      },
    });
  };

  const handleDeleteNotification = (id?: string) => {
    if (!id) return;

    deleteNotification(id, {
      onSuccess: () => {
        setNotifications((prev) => prev.filter((item) => item._id !== id));
      },
    });
  };

  const handleDeleteAll = () => {
    deleteAllNotification(undefined, {
      onSuccess: () => {
        setNotifications([]);
      },
    });
  };

  const sidebarContent = (
    <div
      className={`fixed inset-0 z-9999 font-ubuntu transition-opacity duration-300 ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      <div
        ref={dropdownRef}
        className={`absolute inset-y-0 right-0 flex h-screen w-full max-w-110 flex-col border-l border-gray-200 bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-b border-gray-100 bg-gray-50/70 px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-gray-900">
                  Notifications
                </h3>

                {unreadNotifications.length > 0 && (
                  <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-700">
                    {unreadNotifications.length} new
                  </span>
                )}
              </div>

              <p className="mt-1 text-[11px] text-gray-400">
                Real-time task activity
              </p>
            </div>

            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  onClick={handleDeleteAll}
                  disabled={isDeletingAll}
                  className="flex items-center gap-1 rounded-xl border border-red-100 bg-red-50 px-3 py-1.5 text-[11px] font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                >
                  {isDeletingAll ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Trash2 size={12} />
                  )}
                  Clear all
                </button>
              )}

              <button
                onClick={() => setIsOpen(false)}
                className="rounded-xl border border-gray-200 p-1.5 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50/40">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-14">
              <Loader2 size={26} className="animate-spin text-purple-600" />

              <p className="mt-3 text-xs font-medium text-gray-400">
                Loading notifications...
              </p>
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="rounded-2xl bg-red-50 p-3 text-red-500">
                <AlertCircle size={24} />
              </div>

              <h3 className="mt-4 text-sm font-bold text-gray-800">
                Failed to load notifications
              </h3>

              <button
                onClick={() => refetch()}
                className="mt-4 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-700"
              >
                Try again
              </button>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="rounded-3xl bg-purple-50 p-4 text-purple-400">
                <MessageSquare size={24} />
              </div>

              <h3 className="mt-4 text-sm font-bold text-gray-900">
                All caught up!
              </h3>

              <p className="mt-2 max-w-60 text-[11px] leading-relaxed text-gray-400">
                New updates regarding assigned tasks and projects will appear
                here.
              </p>
            </div>
          ) : (
            <div className="space-y-3 p-4">
              {notifications.map((item) => (
                <div
                  key={item._id}
                  className={`relative overflow-hidden rounded-2xl border bg-white p-4 transition-all hover:shadow-md ${
                    !item.isRead
                      ? "border-purple-100 shadow-sm shadow-purple-100/40"
                      : "border-gray-200"
                  }`}
                >
                  {!item.isRead && (
                    <div className="absolute left-0 top-0 h-full w-1 bg-purple-600" />
                  )}

                  <div className="flex gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                      <CheckCircle2 size={18} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium leading-relaxed text-gray-700 wrap-break-word">
                        {item.message}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-purple-50 px-2.5 py-1 text-[10px] font-bold text-purple-700">
                          {item.task?.title || "Task update"}
                        </span>

                        {!item.isRead && (
                          <span className="rounded-lg bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">
                            New
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                        <div className="flex items-center gap-1 text-[11px] text-gray-400">
                          <Clock3 size={12} />

                          <span>
                            {new Date(item.createdAt || "").toLocaleString([], {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {!item.isRead && (
                            <button
                              onClick={() => handleMarkAsRead(item._id)}
                              disabled={isMarking}
                              className="flex items-center gap-1 rounded-lg border border-green-100 bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-700 transition hover:bg-green-100 disabled:opacity-50"
                            >
                              {isMarking ? (
                                <Loader2 size={11} className="animate-spin" />
                              ) : (
                                <Check size={11} />
                              )}
                              Read
                            </button>
                          )}

                          <button
                            onClick={() => handleDeleteNotification(item._id)}
                            disabled={isDeleting}
                            className="flex items-center gap-1 rounded-lg border border-red-100 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                          >
                            {isDeleting ? (
                              <Loader2 size={11} className="animate-spin" />
                            ) : (
                              <Trash2 size={11} />
                            )}
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative font-ubuntu">
      {/* Notification Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-200 active:scale-95 ${
          isOpen
            ? "border-purple-200 bg-purple-50 text-purple-600"
            : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700"
        }`}
      >
        <Bell size={20} />

        {unreadNotifications.length > 0 && (
          <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white shadow-lg">
            {unreadNotifications.length}
          </span>
        )}
      </button>

      {/* Portal Container */}
      {mounted && createPortal(sidebarContent, document.body)}
    </div>
  );
};

export default Notification;
