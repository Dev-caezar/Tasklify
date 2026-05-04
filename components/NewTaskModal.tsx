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

interface NewTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewTaskModal = ({ isOpen, onClose }: NewTaskModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [tags, setTags] = useState(["Design", "Backend", "Marketing"]);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagValue, setNewTagValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2);

      setTimeout(() => {
        onClose();
        setStep(1);
      }, 2000);
    }, 1500);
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
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-lg max-h-[85vh] rounded-4xl shadow-2xl overflow-y-auto no-scrollbar animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 font-ubuntu">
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
                onClick={onClose}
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
                    <select className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-purple-100 outline-none appearance-none transition-all cursor-pointer">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Project Tags
                </label>
                <div className="flex flex-wrap gap-2 items-center">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-100 bg-purple-50/50 text-xs font-bold text-purple-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all animate-in fade-in zoom-in-95"
                    >
                      {tag}
                      <X
                        size={12}
                        className="opacity-50 group-hover:opacity-100"
                      />
                    </button>
                  ))}

                  {isAddingTag ? (
                    <input
                      autoFocus
                      value={newTagValue}
                      onChange={(e) => setNewTagValue(e.target.value)}
                      onKeyDown={handleAddTag}
                      onBlur={() => setIsAddingTag(false)}
                      placeholder="Press Enter..."
                      className="px-4 py-1.5 rounded-full border border-purple-300 text-xs font-bold outline-none ring-4 ring-purple-50 w-32 animate-in slide-in-from-left-2"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsAddingTag(true)}
                      className="p-2 rounded-full bg-gray-50 text-gray-400 border border-gray-100 hover:bg-purple-600 hover:text-white transition-all active:scale-90 shadow-sm"
                    >
                      <Plus size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 text-sm font-bold text-gray-400 hover:text-gray-600 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-2 py-3 bg-purple-600 text-white text-sm font-bold rounded-2xl shadow-lg shadow-purple-100 hover:bg-purple-700 transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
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
