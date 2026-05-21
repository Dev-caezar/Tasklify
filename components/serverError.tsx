"use client";

import React, { FC } from "react";
import {
  AlertCircle,
  Lock,
  Search,
  ServerCrash,
  WifiOff,
  RefreshCw,
  Home,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface ServerErrorProps {
  statusCode?: number;
  message?: string;
  onRetry?: () => void;
}

const ServerError: FC<ServerErrorProps> = ({
  statusCode,
  message,
  onRetry,
}) => {
  const router = useRouter();

  const errorConfig: Record<number, any> = {
    401: {
      icon: <Lock size={48} className="text-orange-500" />,
      title: "Session Expired",
      description: "Your session has ended. Please log in again to continue.",
      actionText: "Go to Login",
      action: () => router.push("/auth/login"),
      bgColor: "bg-orange-50",
    },
    403: {
      icon: <AlertCircle size={48} className="text-red-500" />,
      title: "Access Denied",
      description: "You don't have permission to view this resource.",
      actionText: "Request Access",
      bgColor: "bg-red-50",
    },
    404: {
      icon: <Search size={48} className="text-blue-500" />,
      title: "Not Found",
      description: "The page or task you are looking for doesn't exist.",
      actionText: "Back to Home",
      action: () => router.push("/dashboard"),
      bgColor: "bg-blue-50",
    },
    500: {
      icon: <ServerCrash size={48} className="text-purple-500" />,
      title: "Server Error",
      description: "Our servers are having a moment. We're working on it!",
      actionText: "Retry Connection",
      bgColor: "bg-purple-50",
    },
  };

  const defaultError = {
    icon: <WifiOff size={48} className="text-gray-500" />,
    title: "Connection Issue",
    description: message || "Check your internet connection and try again.",
    actionText: "Try Again",
    action: onRetry,
    bgColor: "bg-gray-50",
  };

  const config = errorConfig[statusCode as number] || defaultError;

  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center animate-in fade-in zoom-in duration-300 font-ubuntu">
      <div className="max-w-md w-full flex flex-col items-center text-center">
        <div
          className={`${config.bgColor} p-8 rounded-[2.5rem] mb-8 border border-white shadow-2xl shadow-gray-200/50 relative group`}
        >
          <div className="absolute inset-0 bg-white/40 rounded-[2.5rem] blur-xl group-hover:blur-2xl transition-all" />
          <div className="relative transform group-hover:scale-110 transition-transform duration-500">
            {config.icon}
          </div>
        </div>

        <div className="space-y-3 mb-10">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              Error {statusCode || "Network"}
            </span>
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter">
              {config.title}
            </h2>
          </div>
          <p className="text-gray-500 font-medium leading-relaxed">
            {message || config.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <button
            onClick={config.action || onRetry}
            className="flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-gray-200"
          >
            {config.actionText === "Retry Connection" && (
              <RefreshCw size={18} className="animate-spin-slow" />
            )}
            {config.actionText}
          </button>

          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center justify-center gap-2 bg-white border border-gray-100 text-gray-600 px-8 py-4 rounded-2xl font-bold text-sm hover:bg-gray-50 transition-all"
          >
            <Home size={18} />
            Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServerError;
