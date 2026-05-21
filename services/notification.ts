import axiosClient from "@/lib/axiosClient";

export const notificationService = {
  async getAllNotification() {
    const res = await axiosClient.get("/notifications");
    return res.data;
  },
};
