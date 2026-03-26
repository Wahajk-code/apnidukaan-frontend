"use client";

import { ConfirmDialog, Modal, ToastViewport } from "@/components/ui/primitives";
import { useModal } from "@/hooks/use-modal";
import { useToast } from "@/hooks/use-toast";

export const AppOverlays = () => {
  const { modal, closeModal } = useModal();
  const { toasts, dismissToast } = useToast();

  return (
    <>
      <ToastViewport onDismiss={dismissToast} toasts={toasts} />
      <Modal description={modal?.description} open={Boolean(modal)} title={modal?.title ?? ""}>
        <div className="mt-6">
          <button
            className="rounded-pill bg-primary px-4 py-2 text-sm font-semibold text-white"
            onClick={closeModal}
            type="button"
          >
            Continue
          </button>
        </div>
      </Modal>
      <ConfirmDialog
        description="This action cannot be undone in the current demo flow."
        onCancel={closeModal}
        onConfirm={closeModal}
        open={false}
        title="Confirm action"
      />
    </>
  );
};
