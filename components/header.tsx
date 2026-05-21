"use client";

import React, { FC, useState, useRef, useEffect } from "react";
import { Search, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import Notification from "./notification";

const Header: FC = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const user = useAuthStore((state) => state?.user);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const capitalizeFullName = (name: string) => {
    if (!name) return "User Name";
    return name
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const getInitials = (name: string) => {
    if (!name) return "UN";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-50 font-ubuntu">
      {/* Search Bar */}
      <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 w-72 focus-within:ring-4 focus-within:ring-purple-100 focus-within:border-purple-600 transition-all">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent border-none text-sm ml-3 focus:outline-none w-full font-medium text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Right Action Utilities */}
      <div className="flex items-center gap-2">
        {/* Self-contained Notification System Button & Dropdown */}
        <Notification />

        {/* Separator Line */}
        <div className="h-5 w-px bg-gray-200 mx-2"></div>

        {/* Profile Dropdown Container */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={`flex items-center gap-3 p-1.5 rounded-xl transition-all border border-transparent ${
              isProfileOpen ? "bg-gray-50" : "hover:bg-gray-50/60"
            }`}
          >
            {/* Avatar Initials Badge */}
            <div className="h-9 w-9 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-purple-200">
              {getInitials(user?.fullName || "")}
            </div>

            {/* User Text Meta info */}
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-sm font-bold text-gray-900 leading-tight">
                {capitalizeFullName(user?.fullName || "")}
              </span>
            </div>

            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${
                isProfileOpen ? "rotate-180 text-purple-600" : ""
              }`}
            />
          </button>

          {/* Profile Flyout Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 p-1.5 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-purple-100/40 z-50 origin-top-right animate-in fade-in zoom-in-95 duration-150">
              <DropdownLink icon={<User size={15} />} label="My Profile" />
              <DropdownLink
                icon={<Settings size={15} />}
                label="Account Settings"
              />

              <div className="my-1.5 border-t border-gray-100"></div>

              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors text-left group">
                <LogOut
                  size={15}
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const DropdownLink = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-purple-50 hover:text-purple-600 rounded-xl transition-colors text-left">
    <span className="text-gray-400 group-hover:text-purple-600 transition-colors">
      {icon}
    </span>
    {label}
  </button>
);

export default Header;
