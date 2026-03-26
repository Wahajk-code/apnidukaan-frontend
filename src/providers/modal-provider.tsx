"use client";

import { createContext, useContext, useMemo, useState } from "react";

import type { ModalState } from "@/types/ui";

interface ModalContextValue {
  modal: ModalState | null;
  openModal: (modal: ModalState) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [modal, setModal] = useState<ModalState | null>(null);

  const value = useMemo(
    () => ({
      modal,
      openModal: (nextModal: ModalState) => setModal(nextModal),
      closeModal: () => setModal(null)
    }),
    [modal]
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

export const useModalStore = () => {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModalStore must be used within ModalProvider");
  }

  return context;
};
