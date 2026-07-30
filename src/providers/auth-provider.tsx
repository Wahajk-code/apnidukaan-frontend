"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import type { LoginPayload, RegisterPayload, Session } from "@/domain/auth/types";
import { authService } from "@/services/auth.service";
import { APP_ROUTES } from "@/config/routes";
import { guestSession } from "@/lib/auth/session";

interface AuthContextValue {
  session: Session;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session>(guestSession);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    void authService.restoreSession().then((restored) => {
      if (!cancelled) {
        setSession(restored);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      isLoading,
      login: async (payload) => {
        const nextSession = await authService.login(payload);
        setSession(nextSession);
        router.push(APP_ROUTES.postAuthHomeByRole[nextSession.role]);
        router.refresh();
      },
      register: async (payload) => {
        const nextSession = await authService.register(payload);
        setSession(nextSession);
        router.push(APP_ROUTES.postAuthHomeByRole[nextSession.role]);
        router.refresh();
      },
      logout: async () => {
        await authService.logout();
        setSession(guestSession);
        router.push(APP_ROUTES.home);
        router.refresh();
      }
    }),
    [router, session, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthStore = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthStore must be used within AuthProvider");
  }

  return context;
};
