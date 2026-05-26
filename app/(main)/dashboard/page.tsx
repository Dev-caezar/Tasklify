"use client";

import React, { FC, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  BarChart3,
  Loader2,
  Circle,
  Trash2,
  Edit3,
  ChevronRight,
  Plus,
  Calendar,
  AlertCircle,
} from "lucide-react";
import NewTaskModal from "@/components/NewTaskModal";
import ServerError from "@/components/serverError";
import { useGreeting } from "@/hooks/useGreeting";
import { Task } from "@/types/user";
import { ApiError } from "@/types/api";
import { useDashboardOverview } from "../../../hooks/useTasks";

const Dashboard: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading, error, refetch } = useDashboardOverview();
  const greeting = useGreeting();
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="w-full h-[70vh] flex flex-col items-center justify-center gap-4">
        <div className="relative">
          <Loader2 className="animate-spin text-purple-600" size={44} />
          <div className="absolute inset-0 blur-xl bg-purple-400/20 animate-pulse rounded-full" />
        </div>
        <p className="text-gray-500 font-semibold font-ubuntu tracking-tight text-sm">
          Syncing your dashboard...
        </p>
      </div>
    );
  }

  if (error) {
    const apiError = error as ApiError;
    return (
      <ServerError
        statusCode={apiError?.status}
        message={apiError?.message}
        onRetry={() => refetch()}
      />
    );
  }

  const getPriorityStyles = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-50 text-red-700 border-red-100";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "low":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-50 text-green-700 border-green-100/60";
      case "in progress":
      case "in_progress":
        return "bg-purple-50 text-purple-700 border-purple-100/60";
      default:
        return "bg-gray-50 text-gray-600 border-gray-200/60";
    }
  };

  const stats = [
    {
      title: "Total Tasks",
      value: data?.totalTasks || 0,
      icon: <BarChart3 size={20} />,
      label: "All items",
      color: "bg-blue-50 text-blue-600 ring-blue-100",
    },
    {
      title: "Pending",
      value: data?.pendingTasks || 0,
      icon: <Circle size={18} className="stroke-[2.5]" />,
      label: "To do",
      color: "bg-rose-50 text-rose-600 ring-rose-100",
    },
    {
      title: "In Progress",
      value: data?.inProgressTasks || 0,
      icon: <Loader2 size={18} className="animate-spin-slow" />,
      label: "Active",
      color: "bg-amber-50 text-amber-600 ring-amber-100",
    },
    {
      title: "Completed",
      value: data?.completedTasks || 0,
      icon: <CheckCircle2 size={19} />,
      label: "Finished",
      color: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    },
  ];

  return (
    <div className="w-full space-y-8 font-ubuntu animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div className="space-y-1.5">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">
            {greeting.text} 👋
          </h2>
          <p className="text-gray-500 font-medium text-sm">
            You have{" "}
            <span className="text-purple-600 font-bold">
              {data?.totalTasks || 0} active records
            </span>{" "}
            to monitor today.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-purple-700 shadow-lg shadow-purple-600/10 active:scale-98 transition-all"
        >
          <Plus size={18} className="stroke-[2.5]" />
          Create New Task
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl border border-gray-200/70 shadow-sm hover:shadow-md hover:border-purple-200/60 transition-all group relative overflow-hidden"
          >
            <div className="flex justify-between items-center">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                {stat.title}
              </p>
              <div
                className={`p-2 rounded-xl ring-4 ${stat.color} transition-transform group-hover:scale-105`}
              >
                {stat.icon}
              </div>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-gray-900 tracking-tight">
                {stat.value}
              </h3>
              <span className="text-[10px] font-bold text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md uppercase">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/40">
          <h3 className="font-bold text-gray-900 text-base tracking-tight">
            Recent Activity
          </h3>
          <button
            onClick={() => router.push("/tasks")}
            className="group inline-flex items-center gap-1 text-xs font-bold text-purple-600 hover:text-purple-700 transition-colors"
          >
            All Tasks{" "}
            <ChevronRight
              size={14}
              className="group-hover:translate-x-0.5 transition-transform stroke-[2.5]"
            />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-175">
            <thead>
              <tr className="bg-gray-50/20 border-b border-gray-100">
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Task Name
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data?.tasks && data.tasks.length > 0 ? (
                data.tasks.map((task: Task) => (
                  <tr
                    key={task.id}
                    onClick={() => router.push(`/tasks/${task.id}`)}
                    className="hover:bg-purple-50/20 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4.5">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className={`shrink-0 transition-colors ${
                            task.status === "completed"
                              ? "text-emerald-500"
                              : "text-gray-300 hover:text-purple-500"
                          }`}
                        >
                          {task.status === "completed" ? (
                            <CheckCircle2
                              size={19}
                              className="fill-emerald-50/30"
                            />
                          ) : (
                            <Circle size={19} className="stroke-2" />
                          )}
                        </button>
                        <span
                          className={`font-medium text-sm transition-all truncate max-w-70 ${
                            task.status === "completed"
                              ? "text-gray-400 line-through"
                              : "text-gray-700 group-hover:text-gray-900"
                          }`}
                        >
                          {task.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4.5">
                      <span
                        className={`inline-flex items-center border py-1 px-2.5 rounded-lg text-[10px] font-bold uppercase tracking-wide ${getStatusStyles(
                          task.status,
                        )}`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4.5">
                      <span
                        className={`inline-flex items-center border px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide ${getPriorityStyles(
                          task.priority,
                        )}`}
                      >
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4.5">
                      <div className="inline-flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Calendar size={13} className="text-gray-400" />
                        <span>
                          {new Date(task.dueDate).toLocaleDateString([], {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4.5 text-right">
                      <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                          <Edit3 size={15} />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center gap-2.5 max-w-sm mx-auto">
                      <div className="p-3 bg-gray-50 border border-gray-100 rounded-2xl text-gray-400">
                        <AlertCircle size={22} />
                      </div>
                      <h4 className="text-sm font-bold text-gray-800">
                        No active assignments
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        Your plate is clear! Create a new record or take some
                        well-deserved rest.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <NewTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
