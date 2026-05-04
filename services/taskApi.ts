import axiosClient from "./axiosClient";

export const taskService = {
  async getDashboardOverview() {
    const res = await axiosClient.get("/tasks/overview");
    return res.data;
  },
};
