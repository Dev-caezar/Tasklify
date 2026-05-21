import { z } from "zod";

export interface user {
  fullName: string;
  email: string;
  isAuthenticated: boolean;
  token: string;
}

export interface Task {
  title: string;
  description: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  status: "completed" | "pending";
}

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Task title is required")
    .max(100, "Task title must be less than 100 characters")
    .trim(),

  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional(),

  priority: z.enum(["low", "medium", "high"], {
    message: "Priority must be low, medium, or high",
  }),

  dueDate: z
    .string()
    .min(1, "Due date is required")
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, "Due date cannot be in the past"),

  status: z
    .enum(["pending", "in-progress", "completed", "overdue"])
    .optional()
    .default("pending"),
});

export type CreateTaskSchema = z.input<typeof createTaskSchema>;
