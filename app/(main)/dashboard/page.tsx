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
          <Loader2 className="animate-spin text-purple-600" size={48} />
          <div className="absolute inset-0 blur-xl bg-purple-400/20 animate-pulse rounded-full" />
        </div>
        <p className="text-gray-500 font-bold font-ubuntu tracking-tight">
          Syncing your data...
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

  const stats = [
    {
      title: "Total Tasks",
      value: data?.totalTasks || 0,
      icon: <BarChart3 size={20} />,
      trend: "Overall",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending",
      value: data?.pendingTasks || 0,
      icon: <Clock size={20} />,
      trend: "To do",
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "In Progress",
      value: data?.inProgressTasks || 0,
      icon: <Loader2 size={20} />,
      trend: "Working",
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "Completed",
      value: data?.completedTasks || 0,
      icon: <CheckCircle2 size={20} />,
      trend: "Done",
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className="w-full space-y-10 font-ubuntu animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">
            {greeting.text} 👋
          </h2>
          <p className="text-gray-500 font-medium text-sm">
            Managing{" "}
            <span className="text-purple-600 font-black">
              {data?.totalTasks || 0} active tasks
            </span>{" "}
            today.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 text-white px-6 py-3.5 rounded-2xl font-bold text-sm hover:bg-purple-700 transition-all shadow-xl shadow-purple-200 active:scale-95"
        >
          + Create New Task
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-4xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-purple-100/20 transition-all group"
          >
            <div className="flex justify-between items-start mb-3.5">
              <div
                className={`p-2 rounded-2xl transition-all group-hover:rotate-6 ${stat.color}`}
              >
                {stat.icon}
              </div>
              <div className="text-[10px] font-black text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full uppercase">
                {stat.trend}
              </div>
            </div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">
              {stat.title}
            </p>
            <h3 className="text-4xl font-black text-gray-900 mt-2 tracking-tighter">
              {stat.value}
            </h3>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-white/50 backdrop-blur-md">
          <h3 className="font-black text-gray-900 text-xl tracking-tight">
            Recent Activity
          </h3>
          <button
            onClick={() => router.push("/tasks")}
            className="group flex items-center gap-1 text-sm font-bold text-purple-600 hover:text-purple-800 transition-all"
          >
            All Tasks{" "}
            <ChevronRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/30">
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                  Task Name
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                  Status
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                  Priority
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                  Due
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data?.tasks && data.tasks.length > 0 ? (
                data.tasks.map((task: Task) => (
                  <tr
                    key={task.id}
                    onClick={() => router.push(`/tasks/${task.id}`)}
                    className="hover:bg-gray-50/80 transition-all group cursor-pointer"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className={
                            task.status === "completed"
                              ? "text-green-500"
                              : "text-gray-300 hover:text-purple-400"
                          }
                        >
                          {task.status === "completed" ? (
                            <CheckCircle2 size={22} />
                          ) : (
                            <Circle size={22} />
                          )}
                        </button>
                        <span
                          className={`font-bold text-sm ${task.status === "completed" ? "text-gray-400 line-through" : "text-gray-700"}`}
                        >
                          {task.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-50 text-purple-600">
                        {task.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-[10px] font-black uppercase px-3 py-1 border border-gray-100 rounded-lg">
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm text-gray-500 font-bold">
                      {new Date(task.dueDate).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <button className="p-2.5 text-gray-400 hover:text-blue-600">
                          <Edit3 size={18} />
                        </button>
                        <button className="p-2.5 text-gray-400 hover:text-red-600">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-8 py-20 text-center text-gray-400 font-bold"
                  >
                    No tasks found. Your plate is clean!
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
