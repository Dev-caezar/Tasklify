"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  User,
  Settings,
  CreditCard,
  LogOut,
  CheckCircle2,
  Clock,
  MessageSquare,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";

const Header = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const user = useAuthStore((state) => state?.user);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
      if (
        notifyRef.current &&
        !notifyRef.current.contains(event.target as Node)
      ) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const capitalizeFullName = (name: string) => {
    return name
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getInitials = (name: string) => {
    if (!name) return "??";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-50 font-ubuntu">
      {/* Search Bar */}
      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 w-72 focus-within:ring-2 focus-within:ring-purple-100 transition-all">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent border-none text-sm ml-3 focus:outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="relative" ref={notifyRef}>
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className={`relative p-2.5 rounded-xl transition-all ${
              isNotificationsOpen
                ? "bg-purple-50 text-purple-600"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-purple-600 rounded-full border-2 border-white"></span>
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
                <span className="font-bold text-gray-900">Notifications</span>
                <button className="text-[10px] text-purple-600 font-bold uppercase hover:underline">
                  Mark all as read
                </button>
              </div>

              <div className="max-h-100 overflow-y-auto">
                <NotificationItem
                  icon={<CheckCircle2 size={16} className="text-green-500" />}
                  title="Task Completed"
                  desc="Dashboard UI design has been approved."
                  time="2 mins ago"
                />
                <NotificationItem
                  icon={<MessageSquare size={16} className="text-blue-500" />}
                  title="New Comment"
                  desc="Sarah left a comment on 'API Integration'."
                  time="1 hour ago"
                />
                <NotificationItem
                  icon={<Clock size={16} className="text-orange-500" />}
                  title="Deadline Approaching"
                  desc="Submit the Q1 report by end of day."
                  time="3 hours ago"
                />
              </div>

              <button className="w-full py-3 text-center text-xs font-bold text-gray-500 hover:bg-gray-50 border-t border-gray-50 transition-colors">
                View All Notifications
              </button>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-gray-200 mx-2"></div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-gray-50 transition-all border border-transparent"
          >
            <div className="h-9 w-9 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-purple-100">
              {getInitials(user?.fullName || "User Name")}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-sm font-bold text-gray-900 leading-tight">
                {capitalizeFullName(user?.fullName || "User Name")}
              </span>
            </div>
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 p-2 bg-white border border-gray-100 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in duration-150">
              <DropdownLink icon={<User size={16} />} label="My Profile" />
              <DropdownLink
                icon={<Settings size={16} />}
                label="Account Settings"
              />
              <div className="my-2 border-t border-gray-50"></div>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const NotificationItem = ({
  icon,
  title,
  desc,
  time,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  time: string;
}) => (
  <button className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-50 last:border-0">
    <div className="mt-1">{icon}</div>
    <div className="flex flex-col gap-0.5">
      <span className="text-sm font-bold text-gray-900">{title}</span>
      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
      <span className="text-[10px] text-gray-400 mt-1">{time}</span>
    </div>
  </button>
);

const DropdownLink = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-colors">
    {icon} {label}
  </button>
);

export default Header;
