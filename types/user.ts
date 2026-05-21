import { CreateTaskSchema } from "@/validations/user.schema";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed" | "overdue";
  priority: "low" | "medium" | "high";
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileHookReturn {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  refreshProfile: () => Promise<void>;
  initials: string;
}

export type GreetingType = "morning" | "afternoon" | "evening" | "night";

export interface Greeting {
  text: string;
  type: GreetingType;
  hour: number;
}
export interface DashboardData {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  inProgressTasks: number;
  tasks?: Array<Task> | any;
}

export type UpdateTaskPayload = {
  id: string;
} & CreateTaskSchema;
