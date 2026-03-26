"use client";

import { createContext, useContext, useMemo, useState } from "react";

import type { ToastMessage } from "@/types/ui";

interface ToastContextValue {
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const value = useMemo<ToastContextValue>(
    () => ({
      toasts,
      pushToast: (toast) => {
        const id = `${Date.now()}-${Math.random()}`;
        setToasts((current) => [...current, { id, ...toast }]);
        window.setTimeout(() => {
          setToasts((current) => current.filter((item) => item.id !== id));
        }, 3200);
      },
      dismissToast: (id) => setToasts((current) => current.filter((item) => item.id !== id))
    }),
    [toasts]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

export const useToastStore = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToastStore must be used within ToastProvider");
  }

  return context;
};
