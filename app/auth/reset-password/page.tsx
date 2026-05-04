"use client";

import React, { useState, FC } from "react";
import { Lock, Eye, EyeOff, Loader2, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authApi";

const ResetPassword: FC = () => {
  const router = useRouter();

  // Form State
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    // Frontend Validations
    if (password !== confirmPassword) {
      setServerError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setServerError("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      // Retrieve the email we stored earlier in the forgot-password step
      const stored = localStorage.getItem("userEmail");
      const email = stored ? JSON.parse(stored) : "";

      if (!email) {
        setServerError(
          "Session expired. Please start the reset process again.",
        );
        return;
      }

      await authService.resetPassword({
        email,
        newPassword: password,
        confirmPassword: confirmPassword,
      });

      setIsSuccess(true);

      localStorage.removeItem("userEmail");

      setTimeout(() => {
        router.push("/auth/login");
      }, 2500);
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        "Failed to reset password. Please try again.";
      setServerError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6 font-ubuntu">
        <div className="w-full max-w-md text-center space-y-4">
          <div className="inline-flex items-center justify-center h-16 w-16 bg-green-50 text-green-600 rounded-full">
            <CheckCircle2 size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Password Updated</h1>
          <p className="text-gray-500">
            Your password has been changed successfully. <br />
            Redirecting you to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-ubuntu text-gray-900">
      <div className="w-full max-w-[400px] shadow-lg rounded-2xl p-8 border border-gray-50">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight">New Password</h1>
          <p className="text-gray-500 text-sm mt-2">
            Please enter your new secure password below.
          </p>
        </div>

        {serverError && (
          <div className="mb-4 p-3 rounded-lg text-xs font-bold border bg-red-50 border-red-100 text-red-600">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* New Password Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              New Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-12 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !password || !confirmPassword}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Updating...
              </>
            ) : (
              "Reset Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
