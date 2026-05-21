"use client";

import React, { FC, useEffect, useState } from "react";
import {
  X,
  Calendar,
  AlignLeft,
  BarChart3,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Task } from "@/types/user";
import { CreateTaskSchema } from "@/validations/user.schema";

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task;
  onUpdate: (id: string, updatedData: CreateTaskSchema) => void;
  isUpdating: boolean;
}

const EditTaskModal: FC<EditTaskModalProps> = ({
  isOpen,
  onClose,
  task,
  onUpdate,
  isUpdating,
}) => {
  const [formData, setFormData] = useState<CreateTaskSchema>({
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    status: "pending",
  });

  useEffect(() => {
    if (task && isOpen) {
      setFormData({
        title: task.title,
        description: task.description || "",
        dueDate: new Date(task.dueDate).toISOString().split("T")[0],
        priority: task.priority,
        status: task.status,
      });
    }
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(task.id, formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      <div className="relative bg-white w-full max-w-lg rounded-4xl shadow-2xl border border-purple-50 overflow-hidden animate-in zoom-in-95 duration-300">
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          <div className="flex justify-between items-start mb-5">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="p-1 bg-purple-100 text-purple-600 rounded-md">
                  <CheckCircle2 size={14} />
                </span>
                <h2 className="text-xl font-bold text-gray-900">Edit Task</h2>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                Refine your task details.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
            >
              <X size={18} />
            </button>
          </div>

          {/* Reduced vertical spacing from space-y-6 to space-y-4 */}
          <div className="space-y-4">
            {/* Title Section */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                Task Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-600 transition-all font-bold text-gray-900 text-sm"
                placeholder="What's the plan?"
              />
            </div>

            {/* Description Section - Reduced rows from 4 to 2 */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                Description
              </label>
              <div className="relative">
                <AlignLeft
                  className="absolute left-4 top-3 text-gray-400"
                  size={16}
                />
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-600 transition-all font-medium text-gray-700 text-sm resize-none"
                  placeholder="Task objective..."
                />
              </div>
            </div>

            {/* Grid - Tighter gap */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Due Date */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  Due Date
                </label>
                <div className="relative">
                  <Calendar
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={16}
                  />
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) =>
                      setFormData({ ...formData, dueDate: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl pl-10 pr-3 py-2.5 outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-600 transition-all font-bold text-xs text-gray-900"
                  />
                </div>
              </div>

              {/* Status Select */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as any })
                  }
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-600 transition-all font-bold text-xs text-gray-900 appearance-none"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
            </div>

            {/* Priority Selector - More compact buttons */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                Priority
              </label>
              <div className="flex gap-2">
                {["low", "medium", "high"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, priority: p as any })
                    }
                    className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest border transition-all ${
                      formData.priority === p
                        ? "bg-purple-600 text-white border-purple-600 shadow-sm"
                        : "bg-white text-gray-400 border-gray-100 hover:border-purple-200"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons - Reduced padding and top margin */}
          <div className="flex flex-col sm:flex-row gap-2.5 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-50 text-gray-500 font-bold rounded-xl hover:bg-gray-100 transition-all text-sm order-2 sm:order-1"
            >
              Discard
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="flex-[1.5] px-6 py-3 bg-purple-600 text-white font-bold rounded-xl shadow-lg shadow-purple-100 hover:bg-purple-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm order-1 sm:order-2 disabled:opacity-50"
            >
              {isUpdating ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
