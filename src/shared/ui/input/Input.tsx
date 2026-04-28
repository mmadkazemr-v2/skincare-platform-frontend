"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";
import { FormField } from "@/shared/ui/form/FormField";
import { fieldBaseClasses } from "@/shared/ui/form/form-styles";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
}

export const Input: React.FC<InputProps> = ({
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
      <input
        id={id}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(fieldBaseClasses(Boolean(error), disabled), className)}
        {...props}
      />
    </FormField>
  );
};
