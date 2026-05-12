import React from "react";
import { ConfirmationModal } from "@/shared/ui/feedback/modal";
import type { DiseaseView } from "./types";

interface DiseaseDeleteModalProps {
  target: DiseaseView | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DiseaseDeleteModal({ target, isDeleting, onClose, onConfirm }: DiseaseDeleteModalProps) {
  return (
    <ConfirmationModal
      open={Boolean(target)}
      onClose={onClose}
      onConfirm={onConfirm}
      title="حذف بیماری"
      description={target ? `آیا مطمئن هستید که «${target.name}» حذف شود؟` : ""}
      confirmLabel={isDeleting ? "در حال حذف..." : "بله، حذف شود"}
      cancelLabel="انصراف"
      destructive
    />
  );
}
