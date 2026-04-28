"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";
import { FormField } from "./FormField";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  id,
  label,
  helperText,
  error,
  className,
  containerClassName,
  required,
  disabled,
  ...props
}) => {
  const describedBy = error ? `${id}-error` : helperText ? `${id}-helper` : undefined;

  return (
    <FormField
      id={id}
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      className={containerClassName}
    >
      <textarea
        id={id}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          "min-h-[100px] w-full rounded-button border border-neutral-200 bg-white px-3 py-3 text-body2 text-neutral-900 outline-none transition-all placeholder:text-neutral-600/70",
          "hover:border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200",
          error && "border-error-600 focus:border-error-600 focus:ring-error-600/25",
          disabled && "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-600 shadow-none",
          className
        )}
        {...props}
      />
    </FormField>
  );
};
