export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: "default" | "success" | "warning" | "destructive";
}

export interface ModalState {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}
