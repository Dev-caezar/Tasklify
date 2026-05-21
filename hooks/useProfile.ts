"use client";

import { useState, useEffect, useCallback } from "react";
import { authService } from "@/services/authApi";
import { UserProfile, ProfileHookReturn } from "@/types/user";

export const useProfile = (): ProfileHookReturn => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await authService.loadProfile();
      setProfile(data);
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || "Failed to load profile";
      setError(errMsg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const getInitials = (name: string | undefined): string => {
    if (!name) return "??";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  };

  return {
    profile,
    isLoading,
    error,
    refreshProfile: fetchProfile,
    initials: getInitials(profile?.fullName),
  };
};
