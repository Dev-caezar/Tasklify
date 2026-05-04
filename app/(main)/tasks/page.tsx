"use client";

import React, { FC, useState } from "react";
import {
  MoreVertical,
  Calendar,
  Tag,
  Plus,
  Filter,
  ArrowUpDown,
  Search,
} from "lucide-react";
import NewTaskModal from "@/components/NewTaskModal";

const TASKS_DATA = [
  {
    id: 1,
    title: "Finalize Landing Page Design",
    project: "Website Redesign",
    dueDate: "Mar 28, 2026",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Database Schema Update",
    project: "Backend API",
    dueDate: "Mar 30, 2026",
    priority: "Medium",
    status: "To Do",
  },
  {
    id: 3,
    title: "User Interview Analysis",
    project: "UX Research",
    dueDate: "Apr 02, 2026",
    priority: "Low",
    status: "Done",
  },
  {
    id: 4,
    title: "Payment Gateway Integration",
    project: "E-commerce App",
    dueDate: "Mar 29, 2026",
    priority: "High",
    status: "In Progress",
  },
];

const Tasks: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="w-full space-y-6 font-ubuntu animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-96 group">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors"
          />
          <input
            type="text"
            placeholder="Search tasks, projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-purple-100 focus:border-purple-600 outline-none transition-all"
          />
        </div>

        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm">
            <ArrowUpDown size={16} />
            Sort
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-100 active:scale-95"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Create Task</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-4xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Task Details
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Project
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Due Date
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Priority
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Status
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {TASKS_DATA.map((task) => (
                <tr
                  key={task.id}
                  className="group hover:bg-purple-50/30 transition-colors"
                >
                  <td className="px-8 py-5">
                    <span className="text-sm font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
                      {task.title}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                      <Tag size={14} className="text-purple-400" />
                      {task.project}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                      <Calendar size={14} className="text-gray-400" />
                      {task.dueDate}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <PriorityBadge level={task.priority} />
                  </td>
                  <td className="px-8 py-5">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-gray-400 hover:text-purple-600 hover:bg-white rounded-xl transition-all shadow-sm border border-transparent hover:border-gray-100">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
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

const PriorityBadge = ({ level }: { level: string }) => {
  const styles: Record<string, string> = {
    High: "bg-red-50 text-red-600 border-red-100",
    Medium: "bg-orange-50 text-orange-600 border-orange-100",
    Low: "bg-blue-50 text-blue-600 border-blue-100",
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[level]}`}
    >
      {level}
    </span>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    "To Do": "text-gray-400 bg-gray-400",
    "In Progress": "text-purple-600 bg-purple-600",
    Done: "text-green-600 bg-green-600",
  };

  return (
    <div className="flex items-center gap-2">
      <div
        className={`h-1.5 w-1.5 rounded-full ${colors[status].split(" ")[1]}`}
      ></div>
      <span className={`text-xs font-bold ${colors[status].split(" ")[0]}`}>
        {status}
      </span>
    </div>
  );
};

export default Tasks;
