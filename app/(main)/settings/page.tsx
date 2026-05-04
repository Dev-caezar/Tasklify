"use client";

import React, { useState } from "react";
import { User, Lock, Bell, Loader2 } from "lucide-react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <div className="w-full font-ubuntu">
      {/* 1. Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      {/* 2. Simple Tab Switcher */}
      <div className="flex gap-4 border-b border-gray-200 mb-8">
        {["profile", "security", "notifications"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-bold capitalize transition-all ${
              activeTab === tab
                ? "border-b-2 border-purple-600 text-purple-600"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3. Form Container */}
      <div className="space-y-8">
        {/* Profile Section */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase">
                Full Name
              </label>
              <input
                type="text"
                className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-purple-500"
                defaultValue="Alex Rivera"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase">
                Email Address
              </label>
              <input
                type="email"
                className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-purple-500"
                defaultValue="alex@taskly.com"
              />
            </div>
          </div>
        )}

        {/* Security Section */}
        {activeTab === "security" && (
          <div className="max-w-md space-y-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase">
                Current Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-purple-500"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-purple-500"
              />
            </div>
          </div>
        )}

        {/* Notifications Section */}
        {activeTab === "notifications" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div>
                <p className="text-sm font-bold">Email Notifications</p>
                <p className="text-xs text-gray-500">
                  Receive daily summary emails
                </p>
              </div>
              <input
                type="checkbox"
                className="w-5 h-5 accent-purple-600"
                defaultChecked
              />
            </div>
          </div>
        )}

        {/* 4. Action Buttons */}
        <div className="pt-6 border-t border-gray-100 flex justify-end gap-4">
          <button className="text-sm font-bold text-gray-400 hover:text-gray-600">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-purple-600 text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-purple-700 transition-all flex items-center gap-2"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
