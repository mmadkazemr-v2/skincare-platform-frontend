"use client";

import React from "react";
import { BottomSheet } from "./BottomSheet";
import { Button } from "@/shared/ui/button/Button";
import { cn } from "@/shared/utils/cn";

interface SheetOption {
  value: string;
  label: string;
  description?: string;
}

interface OptionSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  options: SheetOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  cancelLabel?: string;
}

export const OptionSheet: React.FC<OptionSheetProps> = ({
  open,
  onClose,
  title,
  options,
  selectedValue,
  onSelect,
  cancelLabel = "انصراف",
}) => {
  return (
    <BottomSheet open={open} onClose={onClose} title={title}>
      <div className="space-y-2">
        {options.map((option) => {
          const isSelected = option.value === selectedValue;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onSelect(option.value);
                onClose();
              }}
              className={cn(
                "w-full rounded-md border border-neutral-200 bg-white p-3 text-right transition-colors",
                "hover:border-primary-500 hover:bg-primary-50",
                isSelected && "border-primary-500 bg-primary-50"
              )}
            >
              <p className="text-body2 font-medium text-neutral-900">{option.label}</p>
              {option.description && <p className="text-caption text-neutral-600">{option.description}</p>}
            </button>
          );
        })}
      </div>

      <Button variant="secondary" fullWidth className="mt-4" onClick={onClose}>
        {cancelLabel}
      </Button>
    </BottomSheet>
  );
};
