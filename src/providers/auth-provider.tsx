"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import type { LoginPayload, RegisterPayload, Session } from "@/domain/auth/types";
import { authService } from "@/services/auth.service";
import { APP_ROUTES } from "@/config/routes";
import { deserializeSession, guestSession, SESSION_KEY, serializeSession } from "@/lib/auth/session";

interface AuthContextValue {
  session: Session;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: LoginPayload["role"]) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const writeSession = (session: Session) => {
  localStorage.setItem(SESSION_KEY, serializeSession(session));
  document.cookie = `${SESSION_KEY}=${encodeURIComponent(serializeSession(session))}; path=/`;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session>(guestSession);
  const router = useRouter();

  useEffect(() => {
    const stored = deserializeSession(localStorage.getItem(SESSION_KEY));
    setSession(stored);
    writeSession(stored);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      login: async (payload) => {
        const nextSession = await authService.login(payload);
        setSession(nextSession);
        writeSession(nextSession);
        router.push(APP_ROUTES.postAuthHomeByRole[nextSession.role]);
        router.refresh();
      },
      register: async (payload) => {
        const nextSession = await authService.register(payload);
        setSession(nextSession);
        writeSession(nextSession);
        router.push(APP_ROUTES.postAuthHomeByRole[nextSession.role]);
        router.refresh();
      },
      logout: async () => {
        await authService.logout();
        setSession(guestSession);
        writeSession(guestSession);
        router.push(APP_ROUTES.home);
        router.refresh();
      },
      switchRole: async (role) => {
        if (!role) {
          return;
        }

        const nextSession = await authService.login({ email: "", password: "", role });
        setSession(nextSession);
        writeSession(nextSession);
        router.push(APP_ROUTES.postAuthHomeByRole[nextSession.role]);
        router.refresh();
      }
    }),
    [router, session]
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
