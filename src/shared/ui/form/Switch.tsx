"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";

interface SwitchProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  id,
  checked,
  onChange,
  label,
  description,
  disabled,
  className,
}) => {
  return (
    <label
      htmlFor={id}
      className={cn(
        "flex items-center justify-between gap-3 rounded-md border border-neutral-200 bg-white p-3",
        disabled && "cursor-not-allowed bg-neutral-100",
        className
      )}
    >
      <span>
        <span className="block text-body2 font-medium text-neutral-900">{label}</span>
        {description && <span className="block text-caption text-neutral-600">{description}</span>}
      </span>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-[18px] w-8 rounded-full transition-colors",
          checked ? "bg-primary-600" : "bg-neutral-300",
          disabled && "opacity-60"
        )}
      >
        <span
          className={cn(
            "absolute top-[1px] h-4 w-4 rounded-full bg-white shadow-sm transition-transform",
            checked ? "right-[1px]" : "right-[15px]"
          )}
        />
      </button>
    </label>
  );
};
