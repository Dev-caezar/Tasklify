import axiosClient from "@/lib/axiosClient";
import { useAuthStore } from "@/store/authStore";
import {
  LoginSchema,
  RegisterSchema,
  ResetPasswordSchema,
  VerifySchema,
} from "@/validations/auth.schema";

export const authService = {
  async register(payload: RegisterSchema) {
    const res = await axiosClient.post("/users/register", payload);
    return res.data;
  },

  async verifyEmail(payload: VerifySchema) {
    const res = await axiosClient.post("/users/verify-otp", payload);
    return res.data;
  },

  async resendOtp(payload: { email: string }) {
    const res = await axiosClient.post("/users/resend-otp", payload);
    return res.data;
  },

  async login(payload: LoginSchema) {
    const res = await axiosClient.post("/users/login", payload);
    const data = res.data;
    useAuthStore.getState().setUser(data.data);
    useAuthStore.getState().setToken(data.token);
    return data;
  },

  async forgotPassword(payload: { email: string }) {
    const res = await axiosClient.post("/users/forgot-password", payload);
    return res.data;
  },

  async verifyForgotCode(payload: VerifySchema) {
    const res = await axiosClient.post("/users/verify-forgot-otp", payload);
    return res.data;
  },

  async resendForgotOtp(payload: { email: string }) {
    const res = await axiosClient.post("/users/resend-forgot-otp", payload);
    return res.data;
  },

  async resetPassword(payload: ResetPasswordSchema) {
    const res = await axiosClient.post("/users/reset-password", payload);
    return res.data;
  },

  async logout() {
    useAuthStore.getState().logout();
  },

  async loadProfile() {
    const res = await axiosClient.get("/auth/profile");
    const data = res.data;
    useAuthStore.getState().setUser(data);
    return data;
  },
};
