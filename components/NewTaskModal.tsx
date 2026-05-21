"use client";

import React, { useState } from "react";
import {
  X,
  Plus,
  Calendar,
  Flag,
  AlignLeft,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useCreateTask } from "@/hooks/useTasks";

interface NewTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewTaskModal = ({ isOpen, onClose }: NewTaskModalProps) => {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [priority, setPriority] = useState<"high" | "medium" | "low">("high");

  const [tags, setTags] = useState(["Design", "Backend", "Marketing"]);

  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagValue, setNewTagValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { mutateAsync, isPending } = useCreateTask();

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("high");
    setStep(1);
    setErrorMessage("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMessage("");

    try {
      await mutateAsync({
        title,
        description,
        dueDate,
        priority,
      });

      setStep(2);

      window.setTimeout(() => {
        resetForm();
        onClose();
      }, 1600);
    } catch (error: any) {
      setErrorMessage(
        error?.message || "Unable to create task. Please try again.",
      );
    }
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();

      if (newTagValue.trim() !== "" && !tags.includes(newTagValue.trim())) {
        setTags([...tags, newTagValue.trim()]);
        setNewTagValue("");
        setIsAddingTag(false);
      }
    } else if (e.key === "Escape") {
      setIsAddingTag(false);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={handleClose}
      />

      <div className="relative bg-white w-full max-w-lg max-h-[85vh] rounded-4xl shadow-2xl overflow-y-auto animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 font-ubuntu">
        {step === 1 ? (
          <form onSubmit={handleSubmit} className="p-8">
            <div className="flex justify-between items-center mb-8 sticky top-5 bg-white z-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                  Create New Task
                </h3>

                <p className="text-sm text-gray-500 mt-1 font-medium">
                  Fill in the details to get started.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2 group">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Task Title
                </label>

                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Design System Audit"
                  className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-purple-100 focus:border-purple-600 outline-none transition-all placeholder:text-gray-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Description
                </label>

                <div className="relative group">
                  <AlignLeft
                    size={16}
                    className="absolute left-4 top-4 text-gray-400 group-focus-within:text-purple-600 transition-colors"
                  />

                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the objective..."
                    rows={3}
                    className="w-full pl-11 pr-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-purple-100 focus:border-purple-600 outline-none transition-all resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Due Date
                  </label>

                  <div className="relative group">
                    <Calendar
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors"
                    />

                    <input
                      type="date"
                      required
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-purple-100 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Priority
                  </label>

                  <div className="relative group">
                    <Flag
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors"
                    />

                    <select
                      value={priority}
                      onChange={(e) =>
                        setPriority(e.target.value as "high" | "medium" | "low")
                      }
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-purple-100 outline-none appearance-none transition-all cursor-pointer"
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {errorMessage ? (
                <div className="rounded-2xl bg-red-50 border border-red-100 p-4 text-sm text-red-700">
                  {errorMessage}
                </div>
              ) : null}
            </div>

            <div className="mt-10 flex gap-4">
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                className="flex-1 py-3 text-sm font-bold text-gray-400 hover:text-gray-600 transition-all"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isPending}
                className="flex-2 py-3 bg-purple-600 text-white text-sm font-bold rounded-2xl shadow-lg shadow-purple-100 hover:bg-purple-700 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isPending ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Create Task"
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-16 flex flex-col items-center text-center animate-in zoom-in-95 duration-500">
            <div className="h-24 w-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8 shadow-inner animate-bounce">
              <CheckCircle2 size={48} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900">Task Launched!</h3>

            <p className="text-gray-500 mt-2 font-medium max-w-60">
              Your new task has been successfully added to your dashboard.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewTaskModal;
