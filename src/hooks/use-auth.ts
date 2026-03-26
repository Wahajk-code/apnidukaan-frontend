"use client";

import { useAuthStore } from "@/providers/auth-provider";

export const useAuth = () => useAuthStore();
