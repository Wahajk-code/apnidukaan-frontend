"use client";

import { AuthProvider } from "@/providers/auth-provider";
import { CartProvider } from "@/providers/cart-provider";
import { ModalProvider } from "@/providers/modal-provider";
import { ToastProvider } from "@/providers/toast-provider";

export const AppProvider = ({ children }: { children: React.ReactNode }) => (
  <ToastProvider>
    <ModalProvider>
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </ModalProvider>
  </ToastProvider>
);
