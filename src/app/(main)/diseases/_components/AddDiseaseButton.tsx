import React from "react";
import { PlusIcon } from "@/shared/ui/icons";

interface AddDiseaseButtonProps {
  onClick: () => void;
}

export function AddDiseaseButton({ onClick }: AddDiseaseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-24 left-4 z-40 inline-flex items-center gap-2 rounded-button bg-primary-600 px-4 py-2.5 text-body2 font-medium text-white shadow-soft ring-1 ring-primary-200 transition-colors hover:bg-primary-700 active:bg-primary-800"
    >
      <PlusIcon className="h-4 w-4" />
      <span>بیماری جدید</span>
    </button>
  );
}
