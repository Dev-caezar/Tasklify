import { useAuthStore } from "@/store/authStore";
import { ApiError } from "@/types/api";
import axios from "axios";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = useAuthStore.getState().token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError: ApiError = new Error(
      error.response?.data?.message || error.message || "An error occurred",
    ) as ApiError;
    customError.status = error.response?.status || 500;
    return Promise.reject(customError);
  },
);

export default axiosClient;
