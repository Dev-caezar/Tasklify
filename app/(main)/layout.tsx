"use client";

import React from "react";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-[#F3BF0414] font-poppins">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
