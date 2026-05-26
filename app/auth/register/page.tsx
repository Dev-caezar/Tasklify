"use client";
import { authService } from "@/services/authApi";
import { registerSchema, RegisterSchema } from "@/validations/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import React, { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeClosed, Loader2 } from "lucide-react";
import { Router } from "next/router";
import { useRouter } from "next/navigation";

const Register: FC = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };
  const [serverMsg, setServerMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterSchema) => {
    setServerMsg(null);
    try {
      const response = await authService.register(data);
      console.log(response.data);
      localStorage.setItem("userEmail", response.data.email);
      setServerMsg({
        type: "success",
        text: response.message,
      });
      setTimeout(() => {
        router.push("/auth/verify-code");
      }, 2000);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";
      setServerMsg({ type: "error", text: message });
      console.log(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10 sm:px-6 lg:px-8 font-ubuntu">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-10 shadow-xl border border-gray-100">
        <div className="text-center">
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Create an account
          </h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
          {serverMsg && (
            <div
              className={`p-3 rounded-lg text-xs font-bold border ${
                serverMsg.type === "success"
                  ? "bg-green-50 border-green-100 text-green-600"
                  : "bg-red-50 border-red-100 text-red-600"
              }`}
            >
              {serverMsg.text}
            </div>
          )}

          <div className="space-y-4 rounded-md">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Jane Doe"
                {...register("fullName")}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 sm:text-sm"
              />
              {errors.fullName && (
                <p className="text-red-500 text-[12px] mt-1.5">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="jane@example.com"
                {...register("email")}
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 sm:text-sm"
              />
              {errors.email && (
                <p className="text-red-500 text-[12px] mt-1.5">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="relative">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
              </div>

              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...register("password")}
                  className="block w-full rounded-lg border border-gray-300 pl-3 pr-10 py-2.5 placeholder-gray-400 shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 sm:text-sm"
                />

                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <Eye size={18} /> : <EyeClosed size={18} />}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-[12px] mt-1.5">
                  {errors.password.message}
                </p>
              )}
            </div>

            <h4 className="text-[14px] text-right">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-purple-600 font-bold hover:underline"
              >
                Login
              </Link>
            </h4>
          </div>

          <div>
            <button
              disabled={isSubmitting}
              className="group relative flex w-full justify-center rounded-lg bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-purple-700 focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Please wait...
                </>
              ) : (
                "Get Started"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
