import axiosClient from "@/lib/axiosClient";
import { CreateTaskSchema } from "@/validations/user.schema";

const normalizeTask = (task: any) => ({
  ...task,
  id: task.id ?? task._id,
});

export const taskService = {
  async getDashboardOverview() {
    const res = await axiosClient.get("/tasks/overview");
    return res.data.data;
  },

  async getAllTasks() {
    const res = await axiosClient.get("/tasks");
    return (res.data.data || []).map(normalizeTask);
  },

  async getSingleTasks(id: string) {
    const res = await axiosClient.get(`/tasks/${id}`);
    return normalizeTask(res.data.data);
  },

  async createTask(payload: CreateTaskSchema) {
    const res = await axiosClient.post("/tasks", payload);
    return normalizeTask(res.data.data);
  },

  async updateTask(payload: CreateTaskSchema, id: string) {
    const res = await axiosClient.patch(`/tasks/${id}`, payload);
    return normalizeTask(res.data.data);
  },

  async markAsCompleted(id: string) {
    const res = await axiosClient.patch(`tasks/${id}/complete`);
    return res.data;
  },

  async deleteTask(id: string) {
    const res = await axiosClient.delete(`/tasks/${id}`);
    return res.data;
  },
};
