"use client";

import React, { useState } from "react";
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Changed from next/router
import { authService } from "@/services/authApi";

const ForgotPassword = () => {
  const router = useRouter(); // Use the correct hook
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverMsg, setServerMsg] = useState<{
    type: "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMsg(null);
    setIsLoading(true);

    try {
      await authService.forgotPassword({ email });
      localStorage.setItem("userEmail", JSON.stringify(email));
      localStorage.setItem("authFlow", "reset");
      setIsSubmitted(true);
      setTimeout(() => {
        router.push("/auth/verify-code");
      }, 3000);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        "Something went wrong. Please try again.";
      console.log(message);
      setServerMsg({ type: "error", text: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 font-ubuntu text-gray-900">
      <div className="w-full max-w-md shadow-lg rounded-2xl p-8 border border-gray-50">
        <Link
          href="/auth/login"
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-purple-600 mb-10 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to login
        </Link>

        {serverMsg && (
          <div className="mb-4 p-3 rounded-lg text-xs font-bold border bg-red-50 border-red-100 text-red-600">
            {serverMsg.text}
          </div>
        )}

        {!isSubmitted ? (
          <div>
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-bold tracking-tight">
                Forgot password?
              </h1>
              <p className="text-gray-500 text-sm mt-2">
                Enter your email and we'll send you a reset code.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  "Send Code"
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 bg-green-50 text-green-600 rounded-full mb-4">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="text-xl font-bold">Check your inbox</h2>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              We sent a reset code to <br />
              <span className="font-semibold text-gray-900">{email}</span>
            </p>
            <p className="mt-4 text-xs text-purple-600 italic animate-pulse">
              Redirecting to verification page...
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="mt-6 text-sm font-bold text-purple-600 hover:text-purple-700"
            >
              Try a different email
            </button>
          </div>
        )}

        <div className="mt-12 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            Need help?{" "}
            <Link href="/support" className="text-purple-600 hover:underline">
              Contact Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
