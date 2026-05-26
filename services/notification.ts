import axiosClient from "@/lib/axiosClient";

export const notificationService = {
  async getAllNotification() {
    const res = await axiosClient.get("/notifications");
    return res.data;
  },

  async markAsRead(id: string) {
    const res = await axiosClient.patch(`notifications/${id}/read`);
    return res.data;
  },

  async deleteNotification(id: string) {
    const res = await axiosClient.delete(`notifications/${id}`);
    return res.data;
  },

  async deleteAllNotification() {
    const res = await axiosClient.delete("/notifications");
    return res.data;
  },
};
