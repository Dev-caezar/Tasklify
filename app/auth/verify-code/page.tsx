"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authApi";

const VerifyCode = () => {
  const router = useRouter();

  const [userEmail, setUserEmail] = useState<string>("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [serverMsg, setServerMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [timeLeft, setTimeLeft] = useState(600);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("userEmail");
    if (stored) {
      try {
        setUserEmail(JSON.parse(stored));
      } catch {
        setUserEmail(stored);
      }
    }
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newCode = [...code];
    newCode[index] = value.substring(value.length - 1);
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // --- HANDLE PASTE FUNCTION ---
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();

    // Only take numbers and limit to 6 digits
    const digits = pastedData
      .replace(/[^0-9]/g, "")
      .split("")
      .slice(0, 6);

    if (digits.length > 0) {
      const newCode = [...code];
      digits.forEach((digit, idx) => {
        if (idx < 6) newCode[idx] = digit;
      });
      setCode(newCode);

      // Focus the next available empty input or the last input
      const nextIndex = digits.length < 6 ? digits.length : 5;
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMsg(null);
    setIsLoading(true);

    const otp = code.join("");
    const flow = localStorage.getItem("authFlow");

    try {
      if (flow === "reset") {
        await authService.verifyForgotCode({
          email: userEmail,
          otp: otp,
        });
        setServerMsg({ type: "success", text: "Code verified!" });
        localStorage.removeItem("authFlow");
        router.push("/auth/reset-password");
      } else {
        await authService.verifyEmail({
          email: userEmail,
          otp: otp,
        });
        setServerMsg({ type: "success", text: "Account verified!" });
        router.push("/dashboard");
      }
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Invalid or expired code.";
      setServerMsg({ type: "error", text: message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    const flow = localStorage.getItem("authFlow");
    if (timeLeft > 0) return;

    try {
      if (flow === "reset") {
        await authService.resendForgotOtp({ email: userEmail });
      } else {
        await authService.resendOtp({ email: userEmail });
      }
      setTimeLeft(600);
      setServerMsg({ type: "success", text: "New code sent!" });
    } catch (error) {
      setServerMsg({ type: "error", text: "Failed to resend code." });
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-ubuntu text-gray-900">
      <div className="w-full max-w-[400px] shadow-lg rounded-2xl p-6 sm:p-8 border border-gray-50">
        <Link
          href="/auth/register"
          className="flex items-center gap-2 text-xs text-gray-400 hover:text-purple-600 mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          Back
        </Link>

        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold tracking-tight">Verify Code</h1>
          <p className="text-gray-500 text-sm mt-1">
            Sent to:{" "}
            <span className="font-semibold text-purple-600">{userEmail}</span>
          </p>

          <div
            className={`mt-4 text-sm font-bold ${timeLeft < 60 ? "text-red-500" : "text-purple-600"}`}
          >
            Expires in {formatTime(timeLeft)}
          </div>
        </div>

        {serverMsg && (
          <div
            className={`mb-4 p-3 rounded-lg text-xs font-bold border ${
              serverMsg.type === "success"
                ? "bg-green-50 border-green-100 text-green-600"
                : "bg-red-50 border-red-100 text-red-600"
            }`}
          >
            {serverMsg.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between gap-1 sm:gap-2">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste} // Add paste handler to each input
                className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={isLoading || code.some((d) => d === "") || timeLeft === 0}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              "Verify"
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Didn't get it?{" "}
            <button
              onClick={handleResend}
              disabled={timeLeft > 0}
              className={`font-bold transition-colors ${timeLeft > 0 ? "text-gray-300 cursor-not-allowed" : "text-purple-600 hover:underline"}`}
            >
              Resend
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyCode;
