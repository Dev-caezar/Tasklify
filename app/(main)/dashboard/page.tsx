"use client";

import React, { FC, useState } from "react";
import {
  CheckCircle2,
  Clock,
  BarChart3,
  ArrowUpRight,
  CheckSquare,
  AlertCircle,
  Loader2,
  MoreVertical,
  Circle,
} from "lucide-react";
import NewTaskModal from "@/components/NewTaskModal";
import { useGreeting } from "@/hooks/useGreeting";
import { useDashboard } from "@/hooks/useDashboard";
import { Task } from "@/types/user";

const Dashboard: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data, isLoading, error } = useDashboard();
  const greeting = useGreeting();

  const stats = [
    {
      id: "total",
      title: "Total Tasks",
      value: data?.totalTasks || 0,
      icon: <BarChart3 size={20} />,
      trend: "Overall",
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: "pending",
      title: "Pending",
      value: data?.pendingTasks || 0,
      icon: <Clock size={20} />,
      trend: "To do",
      color: "bg-orange-50 text-orange-600",
    },
    {
      id: "in-progress",
      title: "In Progress",
      value: data?.inProgressTasks || 0,
      icon: <Loader2 size={20} />,
      trend: "In progress",
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      id: "completed",
      title: "Completed",
      value: data?.completedTasks || 0,
      icon: <CheckCircle2 size={20} />,
      trend: "Done",
      color: "bg-green-50 text-green-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="animate-spin text-purple-600" size={40} />
        <p className="text-gray-500 font-medium">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8 font-ubuntu">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold text-gray-900">
            {greeting.text} 👋
          </h2>
          <p className="text-gray-500 text-sm">
            Tracking{" "}
            <span className="text-purple-600 font-bold">
              {data?.totalTasks} total tasks
            </span>
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-purple-700 transition-all shadow-lg shadow-purple-100"
        >
          + Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-lg">Recent Tasks</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Task Name
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data?.tasks && data.tasks.length > 0 ? (
                data.tasks.map((task: Task) => (
                  <tr
                    key={task.id}
                    className="hover:bg-gray-50/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={
                            task.status === "completed"
                              ? "text-green-500"
                              : "text-gray-300"
                          }
                        >
                          {task.status === "completed" ? (
                            <CheckCircle2 size={18} />
                          ) : (
                            <Circle size={18} />
                          )}
                        </div>
                        <span
                          className={`font-semibold text-sm ${task.status === "completed" ? "text-gray-400 line-through" : "text-gray-700"}`}
                        >
                          {task.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-[10px] font-bold uppercase ${
                          task.status === "completed"
                            ? "bg-green-50 text-green-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${task.status === "completed" ? "bg-green-600" : "bg-orange-600"}`}
                        />
                        {task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <PriorityBadge priority={task.priority} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                      {new Date(task.dueDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-gray-300 hover:text-purple-600 transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-gray-400 text-sm"
                  >
                    No tasks found. Click "+ Create Task" to begin.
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

const StatCard = ({ title, value, icon, trend, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div
        className={`p-3 rounded-xl transition-transform group-hover:scale-110 duration-300 ${color}`}
      >
        {icon}
      </div>
      <div className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-lg uppercase">
        {trend}
      </div>
    </div>
    <p className="text-sm font-medium text-gray-500">{title}</p>
    <h3 className="text-3xl font-bold text-gray-900 mt-1">{value}</h3>
  </div>
);

const PriorityBadge = ({ priority }: { priority: string }) => {
  const styles: any = {
    high: "bg-red-50 text-red-600 border-red-100",
    medium: "bg-orange-50 text-orange-600 border-orange-100",
    low: "bg-blue-50 text-blue-600 border-blue-100",
  };
  return (
    <span
      className={`px-2.5 py-0.5 rounded border text-[10px] font-bold uppercase ${styles[priority] || styles.low}`}
    >
      {priority}
    </span>
  );
};

export default Dashboard;
