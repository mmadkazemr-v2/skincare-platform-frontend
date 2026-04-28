"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";
import { FormField } from "./FormField";

interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  label,
  helperText,
  error,
  required,
  disabled,
  className,
}) => {
  return (
    <FormField label={label} helperText={helperText} error={error} required={required} className={className}>
      <div className="grid gap-2">
        {options.map((option) => {
          const checked = value === option.value;

          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-md border border-neutral-200 bg-white p-3 transition-all",
                checked && "border-primary-500 bg-primary-50/50",
                disabled && "cursor-not-allowed bg-neutral-100"
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={(event) => onChange?.(event.target.value)}
                disabled={disabled}
                required={required}
                className="mt-0.5 h-5 w-5 border-neutral-300 text-primary-600 focus:ring-2 focus:ring-primary-200"
              />
              <span className="space-y-0.5">
                <span className="block text-body2 font-medium text-neutral-900">{option.label}</span>
                {option.description && (
                  <span className="block text-caption text-neutral-600">{option.description}</span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </FormField>
  );
};
