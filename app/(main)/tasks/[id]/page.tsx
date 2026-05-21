"use client";

import React, { FC, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Calendar,
  Trash2,
  Edit3,
  ChevronRight,
  MoreHorizontal,
  Circle,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  useTask,
  useCompleteTask,
  useUpdateTask,
  useDeleteTask,
} from "@/hooks/useTasks";
import EditTaskModal from "@/components/EditTaskModal";
import { CreateTaskSchema } from "@/validations/user.schema";

const TaskDetailsPage: FC = () => {
  const params = useParams();
  const router = useRouter();
  const taskId = params.id as string;

  // State for Edit Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Hooks
  const { data: task, isLoading, isError } = useTask(taskId);
  const { mutate: completeTask, isPending: isCompleting } = useCompleteTask();
  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const handleMarkAsComplete = () => {
    if (task) completeTask(task.id);
  };

  const handleUpdate = (id: string, updatedData: CreateTaskSchema) => {
    updateTask(
      { id, ...updatedData },
      {
        onSuccess: () => setIsEditModalOpen(false),
      },
    );
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId, {
        onSuccess: () => router.push("/dashboard/tasks"),
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-purple-600/20 border-t-purple-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !task) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <AlertCircle size={48} className="text-red-400 mb-4" />
        <h2 className="text-xl font-bold text-gray-900">Task not found</h2>
        <button
          onClick={() => router.back()}
          className="mt-4 text-purple-600 font-bold"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 font-ubuntu animate-in fade-in duration-500">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 overflow-hidden">
        <button
          onClick={() => router.push("/dashboard")}
          className="hover:text-purple-600 transition-colors whitespace-nowrap"
        >
          Dashboard
        </button>
        <ChevronRight size={14} className="shrink-0" />
        <button
          onClick={() => router.push("/dashboard/tasks")}
          className="hover:text-purple-600 transition-colors whitespace-nowrap"
        >
          Tasks
        </button>
        <ChevronRight size={14} className="shrink-0" />
        <span className="text-gray-900 font-medium truncate">{task.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Task Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border border-gray-100 shadow-sm shadow-purple-100/20">
            <div className="flex justify-between items-start mb-8">
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
                {task.title}
              </h1>
              <button className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Clock size={14} /> Description
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg font-medium">
                {task.description || "No description provided for this task."}
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <button
                onClick={handleMarkAsComplete}
                disabled={task.status === "completed" || isCompleting}
                className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${
                  task.status === "completed"
                    ? "bg-green-500 text-white shadow-green-100 cursor-default"
                    : "bg-purple-600 text-white shadow-purple-200 hover:bg-purple-700"
                }`}
              >
                {task.status === "completed" ? (
                  <>
                    <CheckCircle2 size={18} /> Completed
                  </>
                ) : isCompleting ? (
                  "Processing..."
                ) : (
                  "Mark as Complete"
                )}
              </button>

              <button
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold text-sm hover:bg-gray-50 transition-all active:scale-95 shadow-sm"
              >
                <Edit3 size={18} />
                Edit Task
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Meta Details */}
        <div className="space-y-6">
          <div className="bg-gray-50/50 rounded-[2.5rem] p-8 border border-gray-100 space-y-8">
            {/* Status Section */}
            <div className="space-y-3">
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                Status
              </p>
              <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <div
                  className={`w-3 h-3 rounded-full animate-pulse ${getStatusColor(task.status)}`}
                />
                <span className="font-bold text-gray-700 capitalize text-sm">
                  {task.status.replace("-", " ")}
                </span>
              </div>
            </div>

            {/* Details List */}
            <div className="space-y-5">
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">
                Detailed Info
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                    <Calendar size={16} className="text-purple-500" />
                    <span>Due Date</span>
                  </div>
                  <span className="font-bold text-gray-900 text-sm">
                    {new Date(task.dueDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                    <Circle
                      size={16}
                      className={`${getPriorityColor(task.priority)} fill-current`}
                    />
                    <span>Priority</span>
                  </div>
                  <PriorityBadge priority={task.priority} />
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Danger Zone */}
            <button
              onClick={handleDelete}
              className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 py-4 rounded-2xl transition-all font-bold text-sm group border border-transparent hover:border-red-100"
            >
              <Trash2
                size={18}
                className="group-hover:rotate-12 transition-transform"
              />
              Delete Task
            </button>
          </div>
        </div>
      </div>

      {/* Reusable Edit Modal */}
      <EditTaskModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        task={task}
        onUpdate={handleUpdate}
        isUpdating={isUpdating}
      />
    </div>
  );
};

/* --- Helper Styling Functions --- */

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-500";
    case "in-progress":
      return "bg-purple-500";
    case "overdue":
      return "bg-red-500";
    default:
      return "bg-orange-500";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "text-red-500";
    case "medium":
      return "text-blue-500";
    default:
      return "text-gray-400";
  }
};

const PriorityBadge = ({ priority }: { priority: string }) => {
  const styles: Record<string, string> = {
    high: "text-red-600 bg-red-50 border-red-100",
    medium: "text-blue-600 bg-blue-50 border-blue-100",
    low: "text-gray-600 bg-gray-100 border-gray-200",
  };
  return (
    <span
      className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter border ${styles[priority] || styles.low}`}
    >
      {priority}
    </span>
  );
};

export default TaskDetailsPage;
