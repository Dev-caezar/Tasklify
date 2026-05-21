"use client";

import React, { FC, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MoreVertical,
  Calendar,
  Plus,
  Filter,
  ArrowUpDown,
  Search,
} from "lucide-react";
import NewTaskModal from "@/components/NewTaskModal";
import { useTasks } from "@/hooks/useTasks";
import { Task } from "@/types/user";
import ServerError from "@/components/serverError";
import { ApiError } from "@/types/api";

const Tasks: FC = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { data: tasks, isLoading, isError, error, refetch } = useTasks();
  const apiError = error as ApiError;

  const filteredTasks = useMemo(() => {
    if (!tasks) return [];
    const query = searchQuery.trim().toLowerCase();
    if (!query) return tasks;
    return tasks.filter((task) =>
      [task.title, task.description ?? "", task.status, task.priority]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [searchQuery, tasks]);

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="w-full space-y-6 font-ubuntu animate-in fade-in duration-500 pb-10 overflow-x-hidden">
      {/* Search & Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-96 group">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-100"
          />
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto">
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-700">
            <Filter size={16} /> Filter
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-purple-100 active:scale-95 transition-all"
          >
            <Plus size={18} /> Create Task
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="w-full h-[60vh] flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-t-purple-600 rounded-full animate-spin" />
        </div>
      ) : isError ? (
        <ServerError
          statusCode={apiError?.status}
          message={apiError?.message}
          onRetry={() => refetch()}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 lg:hidden">
            {filteredTasks.map((task: Task) => (
              <div
                key={task.id}
                onClick={() => router.push(`/tasks/${task.id}`)}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="flex justify-between mb-2">
                  <StatusBadge status={task.status} />
                  <PriorityBadge level={task.priority} />
                </div>
                <h3 className="font-bold text-gray-900">{task.title}</h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                  {task.description}
                </p>
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center text-[11px] text-gray-400 font-bold">
                  <Calendar size={12} className="mr-1" />{" "}
                  {formatDate(task.dueDate)}
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP TABLE (Fixed layout to prevent scrollbar) */}
          <div className="hidden lg:block bg-white rounded-4xl border border-gray-100 shadow-sm">
            <table className="w-full text-left border-collapse table-fixed">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-50">
                  <th className="w-[20%] px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Task
                  </th>
                  <th className="w-[40%] px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Description
                  </th>
                  <th className="w-[15%] px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Due Date
                  </th>
                  <th className="w-[12%] px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Priority
                  </th>
                  <th className="w-[13%] py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right px-8">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredTasks.map((task: Task) => (
                  <tr
                    key={task.id}
                    className="group hover:bg-gray-50/50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {task.title}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <p
                        className="text-sm text-gray-500 truncate"
                        title={task.description}
                      >
                        {task.description || "—"}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs font-bold text-gray-400 whitespace-nowrap">
                        {formatDate(task.dueDate)}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <PriorityBadge level={task.priority} />
                    </td>
                    <td className="px-6 py-5 text-right">
                      <StatusBadge status={task.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <NewTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

const PriorityBadge = ({ level }: { level: string }) => {
  const styles: Record<string, string> = {
    high: "bg-red-50 text-red-600 border-red-100",
    medium: "bg-orange-50 text-orange-600 border-orange-100",
    low: "bg-blue-50 text-blue-600 border-blue-100",
  };
  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter border ${styles[level.toLowerCase()] || styles.low}`}
    >
      {level}
    </span>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    pending: "bg-orange-50 text-orange-600",
    "in-progress": "bg-purple-50 text-purple-600",
    completed: "bg-green-50 text-green-600",
  };
  return (
    <span
      className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-tighter ${styles[status] || styles.pending}`}
    >
      {status.replace("-", " ")}
    </span>
  );
};

export default Tasks;
